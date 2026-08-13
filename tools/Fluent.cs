/*  Fluent.cs — inicializador autônomo do Fluent para Windows.

    Compilado para Fluent.exe, não depende de Python, Node nem de
    nenhum runtime além do .NET Framework, que já vem no Windows.

    O que ele faz:
      1. Sobe um servidor HTTP local em 127.0.0.1:8123 servindo ./app
      2. Expõe GET/POST /api/progress, que lê e grava progress.json
         ao lado do executável — é isso que faz o progresso sobreviver
         a limpeza de dados do navegador e a atualizações do app
      3. Abre o navegador padrão e fica rodando até você fechar

    Usa TcpListener em vez de HttpListener de propósito: HttpListener
    exige reserva de URL (netsh) ou execução como administrador, e
    obrigar o usuário a isso para estudar inglês seria absurdo.
    TcpListener em loopback funciona sem privilégio nenhum.

    Compilar:
      csc.exe /target:exe /out:Fluent.exe tools\Fluent.cs
*/
using System;
using System.Collections.Generic;
using System.IO;
using System.Net;
using System.Net.Sockets;
using System.Text;
using System.Threading;
using System.Diagnostics;
using System.Globalization;

class Fluent
{
    const int PORT = 8123;
    static string root;          // pasta app/
    static string progressPath;  // progress.json
    static readonly object progressLock = new object();

    static readonly Dictionary<string, string> MIME = new Dictionary<string, string>(StringComparer.OrdinalIgnoreCase) {
        {".html","text/html; charset=utf-8"}, {".js","text/javascript; charset=utf-8"},
        {".css","text/css; charset=utf-8"},   {".json","application/json; charset=utf-8"},
        {".webmanifest","application/manifest+json; charset=utf-8"},
        {".png","image/png"}, {".jpg","image/jpeg"}, {".svg","image/svg+xml"},
        {".mp3","audio/mpeg"}, {".woff2","font/woff2"}, {".ico","image/x-icon"}
    };

    static int Main(string[] args)
    {
        Console.Title = "Fluent - Ingles A1 ate C1";
        string baseDir = AppDomain.CurrentDomain.BaseDirectory;
        root = Path.Combine(baseDir, "app");
        progressPath = Path.Combine(baseDir, "progress.json");

        if (!Directory.Exists(root))
        {
            // permite rodar de dentro de tools/ durante o desenvolvimento
            string alt = Path.GetFullPath(Path.Combine(baseDir, "..", "app"));
            if (Directory.Exists(alt)) { root = alt; progressPath = Path.GetFullPath(Path.Combine(baseDir, "..", "progress.json")); }
            else
            {
                Console.WriteLine();
                Console.WriteLine("  Nao encontrei a pasta 'app' ao lado do executavel.");
                Console.WriteLine("  Coloque o Fluent.exe na mesma pasta que 'app' e tente de novo.");
                Console.WriteLine();
                Console.WriteLine("  Aperte qualquer tecla para sair.");
                Console.ReadKey();
                return 1;
            }
        }

        TcpListener listener;
        try
        {
            listener = new TcpListener(IPAddress.Loopback, PORT);
            listener.Start();
        }
        catch (SocketException)
        {
            Console.WriteLine();
            Console.WriteLine("  A porta " + PORT + " ja esta em uso.");
            Console.WriteLine("  Provavelmente o Fluent ja esta aberto. Abrindo o navegador...");
            OpenBrowser("http://localhost:" + PORT + "/");
            Thread.Sleep(2500);
            return 0;
        }

        Banner();
        OpenBrowser("http://localhost:" + PORT + "/");

        var stop = new ManualResetEvent(false);
        Console.CancelKeyPress += (s, e) => { e.Cancel = true; stop.Set(); };

        var worker = new Thread(() => {
            while (true)
            {
                TcpClient client;
                try { client = listener.AcceptTcpClient(); }
                catch { break; }
                ThreadPool.QueueUserWorkItem(_ => { try { Handle(client); } catch { } });
            }
        });
        worker.IsBackground = true;
        worker.Start();

        stop.WaitOne();
        Console.WriteLine();
        Console.WriteLine("  Encerrando. Seu progresso esta salvo em progress.json.");
        try { listener.Stop(); } catch { }
        Thread.Sleep(400);
        return 0;
    }

    static void Banner()
    {
        Console.WriteLine();
        Console.WriteLine("  ==================================================");
        Console.WriteLine("   FLUENT - Plataforma de Ingles A1 ate C1");
        Console.WriteLine("  ==================================================");
        Console.WriteLine();
        Console.WriteLine("   Rodando em:  http://localhost:" + PORT);
        Console.WriteLine("   Progresso:   progress.json (ao lado deste programa)");
        Console.WriteLine();
        Console.WriteLine("   Vai abrir numa janela separada, sem barra de");
        Console.WriteLine("   enderecos nem abas — como um aplicativo instalado.");
        Console.WriteLine();
        Console.WriteLine("   Seu progresso e salvo em disco automaticamente e");
        Console.WriteLine("   NAO se perde quando o app e atualizado.");
        Console.WriteLine();
        Console.WriteLine("   Esta janela preta e o servidor: precisa ficar aberta.");
        Console.WriteLine("   Para encerrar: feche esta janela ou aperte Ctrl+C.");
        Console.WriteLine();
    }

    /* Abre em modo "app": uma janela do Edge/Chrome sem barra de endereco,
       sem abas e sem os controles normais do navegador — visualmente
       identica a um programa instalado, embora por baixo continue sendo
       a mesma engine web. E o mesmo truque que instaladores de PWA usam
       no Windows. Se nao achar Edge nem Chrome, cai para o navegador
       padrao numa aba normal — continua funcionando, só sem o efeito. */
    static void OpenBrowser(string url)
    {
        string browser = FindChromiumBrowser();
        if (browser != null)
        {
            try
            {
                Process.Start(new ProcessStartInfo(browser, "--app=" + url) { UseShellExecute = false });
                return;
            }
            catch { /* cai para o navegador padrao abaixo */ }
        }
        try { Process.Start(new ProcessStartInfo(url) { UseShellExecute = true }); }
        catch { Console.WriteLine("   Abra manualmente: " + url); }
    }

    static string FindChromiumBrowser()
    {
        string pf = Environment.GetFolderPath(Environment.SpecialFolder.ProgramFiles);
        string pf86 = Environment.GetFolderPath(Environment.SpecialFolder.ProgramFilesX86);
        string local = Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData);
        string[] candidates = {
            Path.Combine(pf86, "Microsoft\\Edge\\Application\\msedge.exe"),
            Path.Combine(pf,   "Microsoft\\Edge\\Application\\msedge.exe"),
            Path.Combine(pf,   "Google\\Chrome\\Application\\chrome.exe"),
            Path.Combine(pf86, "Google\\Chrome\\Application\\chrome.exe"),
            Path.Combine(local,"Google\\Chrome\\Application\\chrome.exe"),
        };
        foreach (string c in candidates) if (File.Exists(c)) return c;
        return null;
    }

    /* ---------------- HTTP ---------------- */

    static void Handle(TcpClient client)
    {
        using (client)
        using (var net = client.GetStream())
        {
            client.ReceiveTimeout = 15000;
            client.SendTimeout = 15000;

            string requestLine;
            var headers = new Dictionary<string, string>(StringComparer.OrdinalIgnoreCase);
            if (!ReadHead(net, out requestLine, headers)) return;

            var parts = requestLine.Split(' ');
            if (parts.Length < 2) return;
            string method = parts[0];
            string target = parts[1];

            int q = target.IndexOf('?');
            string pathOnly = q >= 0 ? target.Substring(0, q) : target;
            pathOnly = Uri.UnescapeDataString(pathOnly);

            if (pathOnly.StartsWith("/api/progress", StringComparison.OrdinalIgnoreCase))
            { HandleProgress(net, method, headers); return; }

            if (method != "GET" && method != "HEAD")
            { Send(net, 405, "text/plain; charset=utf-8", Encoding.UTF8.GetBytes("Method Not Allowed")); return; }

            ServeFile(net, pathOnly, method == "HEAD", headers);
        }
    }

    static bool ReadHead(NetworkStream net, out string requestLine, Dictionary<string, string> headers)
    {
        requestLine = null;
        var sb = new StringBuilder();
        int b, consecutive = 0;
        while ((b = net.ReadByte()) != -1)
        {
            sb.Append((char)b);
            if (b == '\n') { consecutive++; if (consecutive == 2) break; }
            else if (b != '\r') consecutive = 0;
            if (sb.Length > 32768) return false;
        }
        var lines = sb.ToString().Split(new[] { "\r\n" }, StringSplitOptions.None);
        if (lines.Length == 0 || lines[0].Length == 0) return false;
        requestLine = lines[0];
        for (int i = 1; i < lines.Length; i++)
        {
            int c = lines[i].IndexOf(':');
            if (c > 0) headers[lines[i].Substring(0, c).Trim()] = lines[i].Substring(c + 1).Trim();
        }
        return true;
    }

    static void HandleProgress(NetworkStream net, string method, Dictionary<string, string> headers)
    {
        if (method == "GET")
        {
            byte[] body;
            lock (progressLock)
            {
                body = File.Exists(progressPath)
                    ? File.ReadAllBytes(progressPath)
                    : Encoding.UTF8.GetBytes("{}");
            }
            Send(net, 200, "application/json; charset=utf-8", body, true);
            return;
        }

        if (method == "POST")
        {
            int len = 0;
            string cl;
            if (headers.TryGetValue("Content-Length", out cl))
                int.TryParse(cl, NumberStyles.Integer, CultureInfo.InvariantCulture, out len);
            if (len <= 0 || len > 40 * 1024 * 1024)
            { Send(net, 400, "text/plain", Encoding.UTF8.GetBytes("bad length")); return; }

            var buf = new byte[len];
            int got = 0;
            while (got < len)
            {
                int n = net.Read(buf, got, len - got);
                if (n <= 0) break;
                got += n;
            }
            if (got != len) { Send(net, 400, "text/plain", Encoding.UTF8.GetBytes("short body")); return; }

            // Gravação atômica: escreve num temporário e só então substitui.
            // Se faltar energia no meio, o progress.json antigo continua intacto.
            lock (progressLock)
            {
                string tmp = progressPath + ".tmp";
                File.WriteAllBytes(tmp, buf);
                if (File.Exists(progressPath))
                {
                    string bak = progressPath + ".bak";
                    try { File.Replace(tmp, progressPath, bak); }
                    catch { File.Copy(tmp, progressPath, true); File.Delete(tmp); }
                }
                else File.Move(tmp, progressPath);
            }
            Send(net, 200, "application/json; charset=utf-8", Encoding.UTF8.GetBytes("{\"ok\":true}"), true);
            return;
        }

        Send(net, 405, "text/plain", Encoding.UTF8.GetBytes("Method Not Allowed"));
    }

    static void ServeFile(NetworkStream net, string pathOnly, bool headOnly, Dictionary<string, string> headers)
    {
        if (pathOnly == "/" || pathOnly.Length == 0) pathOnly = "/index.html";

        string rel = pathOnly.TrimStart('/').Replace('/', Path.DirectorySeparatorChar);
        string full;
        try { full = Path.GetFullPath(Path.Combine(root, rel)); }
        catch { Send(net, 400, "text/plain", Encoding.UTF8.GetBytes("bad path")); return; }

        // trava de segurança: nada fora de app/
        string rootFull = Path.GetFullPath(root);
        if (!full.StartsWith(rootFull, StringComparison.OrdinalIgnoreCase))
        { Send(net, 403, "text/plain", Encoding.UTF8.GetBytes("Forbidden")); return; }

        if (!File.Exists(full))
        { Send(net, 404, "text/plain; charset=utf-8", Encoding.UTF8.GetBytes("Nao encontrado: " + pathOnly)); return; }

        string mime;
        if (!MIME.TryGetValue(Path.GetExtension(full), out mime)) mime = "application/octet-stream";
        byte[] data = File.ReadAllBytes(full);

        // Validador de cache. Sem isto o navegador serve JavaScript velho
        // depois de uma atualizacao do app — bug real, observado em teste.
        var fi = new FileInfo(full);
        string etag = "\"" + fi.Length.ToString("x") + "-" +
                      fi.LastWriteTimeUtc.Ticks.ToString("x") + "\"";

        string inm;
        if (!headOnly && headers != null && headers.TryGetValue("If-None-Match", out inm) && inm == etag)
        { Send(net, 304, mime, new byte[0], false, true, etag); return; }

        Send(net, 200, mime, data, false, headOnly, etag);
    }

    static void Send(NetworkStream net, int status, string mime, byte[] body,
                     bool noStore = false, bool headOnly = false, string etag = null)
    {
        string reason = status == 200 ? "OK" : status == 304 ? "Not Modified"
                      : status == 404 ? "Not Found"
                      : status == 403 ? "Forbidden" : status == 400 ? "Bad Request"
                      : status == 405 ? "Method Not Allowed" : "Error";
        var head = new StringBuilder();
        head.Append("HTTP/1.1 ").Append(status).Append(' ').Append(reason).Append("\r\n");
        if (status != 304)
        {
            head.Append("Content-Type: ").Append(mime).Append("\r\n");
            head.Append("Content-Length: ").Append(body.Length).Append("\r\n");
        }
        // "no-cache" obriga o navegador a revalidar; o ETag torna essa
        // revalidacao barata (304 quando nada mudou). Sem o ETag, o
        // navegador acaba servindo codigo velho depois de atualizar.
        head.Append("Cache-Control: ").Append(noStore ? "no-store" : "no-cache").Append("\r\n");
        if (etag != null) head.Append("ETag: ").Append(etag).Append("\r\n");
        head.Append("Connection: close\r\n\r\n");

        byte[] h = Encoding.UTF8.GetBytes(head.ToString());
        net.Write(h, 0, h.Length);
        if (!headOnly && body.Length > 0) net.Write(body, 0, body.Length);
        net.Flush();
    }
}

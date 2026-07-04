import com.sun.net.httpserver.HttpExchange;
import com.sun.net.httpserver.HttpHandler;
import com.sun.net.httpserver.HttpServer;
import java.io.File;
import java.io.FileInputStream;
import java.io.IOException;
import java.io.OutputStream;
import java.net.InetSocketAddress;

public class AppServer {
    public static void main(String[] args) throws IOException {
        int port = 8080;
        // Membuat server HTTP pada port 8080
        HttpServer server = HttpServer.create(new InetSocketAddress(port), 0);
        
        // Menangani semua request static file
        server.createContext("/", new StaticFileHandler());
        server.setExecutor(null); // menggunakan executor default
        
        System.out.println("====================================================");
        System.out.println(" WealthGuard AI / FinAI - Java & HTML Active Server");
        System.out.println("====================================================");
        System.out.println(" Server berhasil berjalan!");
        System.out.println(" Silakan buka browser Anda di: http://localhost:" + port);
        System.out.println(" Tekan Ctrl+C di terminal untuk mematikan server.");
        System.out.println("====================================================");
        
        server.start();
    }

    static class StaticFileHandler implements HttpHandler {
        @Override
        public void handle(HttpExchange exchange) throws IOException {
            String path = exchange.getRequestURI().getPath();
            
            // Default file ke index.html
            if (path.equals("/")) {
                path = "/index.html";
            }

            // Mencegah security directory traversal
            if (path.contains("..")) {
                sendError(exchange, 403, "Access Denied");
                return;
            }

            // Cari file di root folder proyek
            File file = new File("." + path);
            
            if (file.exists() && !file.isDirectory()) {
                String contentType = getContentType(path);
                exchange.getResponseHeaders().set("Content-Type", contentType);
                exchange.sendResponseHeaders(200, file.length());

                // Mengirimkan isi file (bytes) ke browser
                try (OutputStream os = exchange.getResponseBody();
                     FileInputStream fis = new FileInputStream(file)) {
                    byte[] buffer = new byte[4096];
                    int bytesRead;
                    while ((bytesRead = fis.read(buffer)) != -1) {
                        os.write(buffer, 0, bytesRead);
                    }
                }
            } else {
                sendError(exchange, 404, "404 File Not Found: " + path);
            }
        }

        private String getContentType(String path) {
            if (path.endsWith(".html")) return "text/html; charset=utf-8";
            if (path.endsWith(".css")) return "text/css; charset=utf-8";
            if (path.endsWith(".js")) return "application/javascript; charset=utf-8";
            if (path.endsWith(".png")) return "image/png";
            if (path.endsWith(".svg")) return "image/svg+xml";
            if (path.endsWith(".ico")) return "image/x-icon";
            return "application/octet-stream";
        }

        private void sendError(HttpExchange exchange, int statusCode, String message) throws IOException {
            exchange.sendResponseHeaders(statusCode, message.length());
            try (OutputStream os = exchange.getResponseBody()) {
                os.write(message.getBytes());
            }
        }
    }
}

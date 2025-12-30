package com.frontend.wifi;

import android.util.Log;

import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.io.PrintWriter;
import java.net.ServerSocket;
import java.net.Socket;
import java.util.Locale;
import java.util.Random;

/**
 * WifiServer handles Host-side logic:
 * - Generates session code
 * - Listens for client connection
 * - Verifies session code
 * - Maintains connection state
 */
public class WifiServer {

    private static final String TAG = "WifiServer";
    private static final int PORT = 8988;

    private ServerSocket serverSocket;
    private Socket clientSocket;
    private PrintWriter out;
    private BufferedReader in;

    private ConnectionState state = ConnectionState.IDLE;
    private String sessionCode;

    public ConnectionState getState() {
        return state;
    }

    public String getSessionCode() {
        return sessionCode;
    }

    /**
     * Starts the server and waits for a client.
     */
    public void startServer() {
        state = ConnectionState.WAITING;
        sessionCode = generateSessionCode();

        new Thread(() -> {
            try {
                serverSocket = new ServerSocket(PORT);
                Log.d(TAG, "Server started. Waiting for client...");

                clientSocket = serverSocket.accept();
                Log.d(TAG, "Client connected");

                in = new BufferedReader(
                        new InputStreamReader(clientSocket.getInputStream())
                );
                out = new PrintWriter(
                        clientSocket.getOutputStream(), true
                );

                // Read code sent by client
                String receivedCode = in.readLine();

                if (sessionCode.equals(receivedCode)) {
                    out.println("OK");
                    state = ConnectionState.CONNECTED;
                    Log.d(TAG, "Client verified successfully");
                } else {
                    out.println("FAIL");
                    state = ConnectionState.FAILED;
                    Log.e(TAG, "Wrong session code");
                    close();
                }

            } catch (IOException e) {
                state = ConnectionState.FAILED;
                Log.e(TAG, "Server error", e);
                close();
            }
        }).start();
    }

    /**
     * Stops the server and cleans up resources.
     */
    public void stopServer() {
        close();
        state = ConnectionState.IDLE;
    }

    /**
     * Close all sockets and streams.
     */
    private void close() {
        try {
            if (in != null) in.close();
            if (out != null) out.close();
            if (clientSocket != null && !clientSocket.isClosed())
                clientSocket.close();
            if (serverSocket != null && !serverSocket.isClosed())
                serverSocket.close();
        } catch (IOException e) {
            Log.e(TAG, "Error closing server", e);
        }
    }

    /**
     * Generates a random 5-character session code.
     */
    private String generateSessionCode() {
        String chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
        Random random = new Random();
        StringBuilder code = new StringBuilder();

        for (int i = 0; i < 5; i++) {
            code.append(chars.charAt(random.nextInt(chars.length())));
        }

        return code.toString().toUpperCase(Locale.US);
    }
}

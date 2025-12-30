package com.frontend.wifi;

import android.util.Log;

import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.io.PrintWriter;
import java.net.InetSocketAddress;
import java.net.Socket;

/**
 * WifiClient handles connecting to the Host (WifiServer),
 * sending the session code, and maintaining connection state.
 */
public class WifiClient {

    private static final String TAG = "WifiClient";
    private static final int PORT = 8988;
    private static final int TIMEOUT_MS = 5000;

    private Socket socket;
    private PrintWriter out;
    private BufferedReader in;

    private ConnectionState state = ConnectionState.IDLE;

    public ConnectionState getState() {
        return state;
    }

    /**
     * Connect to the host using IP address and session code.
     */
    public void connect(String hostIp, String sessionCode) {
        state = ConnectionState.CONNECTING;

        new Thread(() -> {
            try {
                socket = new Socket();
                socket.connect(new InetSocketAddress(hostIp, PORT), TIMEOUT_MS);

                out = new PrintWriter(socket.getOutputStream(), true);
                in = new BufferedReader(new InputStreamReader(socket.getInputStream()));

                // Send session code to host
                out.println(sessionCode);

                // Wait for server response
                String response = in.readLine();

                if ("OK".equals(response)) {
                    state = ConnectionState.CONNECTED;
                    Log.d(TAG, "Connected to host successfully");
                } else {
                    state = ConnectionState.FAILED;
                    Log.e(TAG, "Invalid session code");
                    close();
                }

            } catch (IOException e) {
                state = ConnectionState.FAILED;
                Log.e(TAG, "Connection failed", e);
                close();
            }
        }).start();
    }

    /**
     * Close connection and cleanup resources.
     */
    public void close() {
        try {
            if (in != null) in.close();
            if (out != null) out.close();
            if (socket != null && !socket.isClosed()) socket.close();
        } catch (IOException e) {
            Log.e(TAG, "Error closing client", e);
        }
        state = ConnectionState.IDLE;
    }
}

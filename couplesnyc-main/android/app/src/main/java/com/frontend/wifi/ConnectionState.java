package com.frontend.wifi;

/**
 * Represents the current state of Wi‑Fi connection
 * between Host and Client.
 */
public enum ConnectionState {

    /** No session started */
    IDLE,

    /** Host is running and waiting for client */
    WAITING,

    /** Client is trying to connect */
    CONNECTING,

    /** Client and Host are successfully connected */
    CONNECTED,

    /** Connection failed or wrong code */
    FAILED
}

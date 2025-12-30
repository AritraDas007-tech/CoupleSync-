package com.frontend.bridge;

import androidx.annotation.NonNull;

import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;
import com.facebook.react.bridge.Promise;

import com.frontend.wifi.ConnectionState;
import com.frontend.wifi.WifiClient;
import com.frontend.wifi.WifiServer;

public class WifiBridgeModule extends ReactContextBaseJavaModule {

    private static WifiServer wifiServer;
    private static WifiClient wifiClient;

    public WifiBridgeModule(ReactApplicationContext reactContext) {
        super(reactContext);
        wifiServer = new WifiServer();
        wifiClient = new WifiClient();
    }

    @NonNull
    @Override
    public String getName() {
        return "WifiBridge";
    }

    // ================= HOST =================

    @ReactMethod
    public void startHost(Promise promise) {
        try {
            wifiServer.startServer();
            promise.resolve(wifiServer.getSessionCode());
        } catch (Exception e) {
            promise.reject("HOST_ERROR", e);
        }
    }

    // ================= CLIENT =================

    @ReactMethod
    public void joinSession(String hostIp, String code, Promise promise) {
        try {
            wifiClient.connect(hostIp, code);
            promise.resolve(true);
        } catch (Exception e) {
            promise.reject("CLIENT_ERROR", e);
        }
    }

    // ================= STATE =================

    @ReactMethod
    public void getConnectionState(Promise promise) {
        ConnectionState state;

        if (wifiServer.getState() != ConnectionState.IDLE) {
            state = wifiServer.getState();
        } else {
            state = wifiClient.getState();
        }

        promise.resolve(state.name());
    }

    // ================= STOP =================

    @ReactMethod
    public void stopSession() {
        wifiServer.stopServer();
        wifiClient.close();
    }
}

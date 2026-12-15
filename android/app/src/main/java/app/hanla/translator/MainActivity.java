package app.hanla.translator;

import android.content.Context;
import android.content.Intent;
import android.os.Bundle;
import androidx.activity.EdgeToEdge;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        EdgeToEdge.enable(this);
        takeMode(getIntent());
    }

    @Override
    protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        setIntent(intent);
        takeMode(intent);
    }

    @Override
    public void onPause() {
        super.onPause();
        HanlaWidget.updateAll(this);
    }

    /** 위젯 버튼에서 넘어온 모드를 웹 앱이 읽을 수 있게 저장하고 알린다. */
    private void takeMode(Intent intent) {
        if (intent == null) return;
        String mode = intent.getStringExtra(HanlaWidget.EXTRA_MODE);
        if (mode == null) return;
        intent.removeExtra(HanlaWidget.EXTRA_MODE);
        getSharedPreferences("CapacitorStorage", Context.MODE_PRIVATE)
            .edit().putString("pendingMode", mode).apply();
        if (bridge != null && bridge.getWebView() != null) {
            bridge.getWebView().post(() -> bridge.getWebView().evaluateJavascript(
                "window.__hanlaCheckPending&&window.__hanlaCheckPending()", null));
        }
    }
}

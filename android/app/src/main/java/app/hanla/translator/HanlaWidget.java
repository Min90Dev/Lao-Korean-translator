package app.hanla.translator;

import android.app.PendingIntent;
import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.widget.RemoteViews;
import org.json.JSONObject;

/** 홈 화면 위젯: 한국어 말하기 / 라오스어 말하기 / 글 번역 바로가기 + 마지막 번역 */
public class HanlaWidget extends AppWidgetProvider {

    public static final String EXTRA_MODE = "hanla_mode";

    @Override
    public void onUpdate(Context ctx, AppWidgetManager mgr, int[] ids) {
        for (int id : ids) mgr.updateAppWidget(id, build(ctx));
    }

    public static void updateAll(Context ctx) {
        AppWidgetManager mgr = AppWidgetManager.getInstance(ctx);
        int[] ids = mgr.getAppWidgetIds(new ComponentName(ctx, HanlaWidget.class));
        if (ids != null && ids.length > 0) for (int id : ids) mgr.updateAppWidget(id, build(ctx));
    }

    private static RemoteViews build(Context ctx) {
        RemoteViews v = new RemoteViews(ctx.getPackageName(), R.layout.widget_hanla);
        v.setOnClickPendingIntent(R.id.w_ko, open(ctx, "voice-ko", 1));
        v.setOnClickPendingIntent(R.id.w_lo, open(ctx, "voice-lo", 2));
        v.setOnClickPendingIntent(R.id.w_text, open(ctx, "text", 3));
        v.setOnClickPendingIntent(R.id.w_last, open(ctx, "text", 4));

        String last = ctx.getSharedPreferences("CapacitorStorage", Context.MODE_PRIVATE).getString("lastPair", null);
        String line = ctx.getString(R.string.widget_empty);
        if (last != null) {
            try {
                JSONObject o = new JSONObject(last);
                String tr = o.optString("tr", "");
                if (!tr.isEmpty()) line = o.optString("src", "") + "\n→ " + tr;
            } catch (Exception ignored) {}
        }
        v.setTextViewText(R.id.w_last, line);
        return v;
    }

    private static PendingIntent open(Context ctx, String mode, int code) {
        Intent i = new Intent(ctx, MainActivity.class);
        i.setAction("app.hanla.translator.OPEN_" + code);
        i.putExtra(EXTRA_MODE, mode);
        i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_SINGLE_TOP);
        return PendingIntent.getActivity(ctx, code, i, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
    }
}

package com.aynenhope.bigatycoon;

import android.os.Bundle;
import androidx.activity.EdgeToEdge;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {

    @Override
    protected void onCreate(Bundle savedInstanceState) {
    getWindow().getDecorView().setBackgroundColor(android.graphics.Color.parseColor("#0b1220"));
        super.onCreate(savedInstanceState);
        EdgeToEdge.enable(this);
    }
}

package com.groupcalling

import android.content.Intent
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.ReactContextBaseJavaModule
import com.facebook.react.bridge.ReactMethod

class VideoRoom(private val reactContext:ReactApplicationContext):ReactContextBaseJavaModule(reactContext) {
    override fun getName(): String {
    return "VideoRoomModule"
    }
    @ReactMethod
    fun createRoom(){
        val intent = Intent(reactApplicationContext, CreateRoom::class.java)
        intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
        reactApplicationContext.startActivity(intent)
    }
}
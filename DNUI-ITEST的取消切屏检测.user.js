// ==UserScript==
// @name         DNUI-ITEST的取消切屏检测
// @namespace    http://tampermonkey-
// @version      1.0
// @description  取消考试切屏功能，用于调试网站
// @author       Your name
// @include      http://itestcloud.unipus.cn/*
// @include      https://itestcloud.unipus.cn/*
// @include      http://mooc.neumooc.com/*
// @match        https://examstu.neumooc.com/*
// @match        http://www2.stat.duke.edu/*
// @grant        none
// ==/UserScript==

(function() {
    'use strict';

    // 定义一个变量用于记录是否已经触发了onfocus事件
    var hasFocused = false;

    // 重新设置onblur和onfocus的configurable和writable属性
    Object.defineProperty(window, 'onblur', {
        configurable: true,
        writable: true
    });
    Object.defineProperty(window, 'onfocus', {
        configurable: true,
        writable: true
    });

    // 只触发一次onfocus事件
    window.onfocus = function () {
        if (!hasFocused) {
            console.log("onfocus事件触发了");
            hasFocused = true;
        }
    }

    // 在第一次触发onfocus事件后将其重新设置为null，以取消其绑定
    if (hasFocused) {
        window.onfocus = null;
        window.onblur = null;
    }
})();

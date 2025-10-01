// ==UserScript==
// @name         DNUI-一键学习助手
// @namespace    http://tampermonkey/hw
// @version      1
// @description  在网页上添加一键学习按钮，并自动点击所有文本为“学习”的button按钮
// @match        http://hw.webvpn.neusoft.edu.cn/*
// @match        http://hw.neusoft.edu.cn/*
// @grant        none
// ==/UserScript==

(function() {
    'use strict';

    // 添加按钮
    var btn = document.createElement('button');
    btn.innerHTML = '一键学习';
    btn.addEventListener('click', function() {
        // 点击所有文本为“学习”的button按钮
        var buttons = document.querySelectorAll('button');
        for (var i = 0; i < buttons.length; i++) {
            if (buttons[i].textContent === '学习') {
                buttons[i].click();
            }
        }
    });

    var header = document.querySelector('.navbar-header');
    header.insertAdjacentElement('beforeend', btn); // 将按钮添加到最右侧
})();

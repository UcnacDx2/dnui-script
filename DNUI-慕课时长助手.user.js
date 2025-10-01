// ==UserScript==
// @name         DNUI-慕课时长助手
// @namespace    http://example.com/
// @version      1
// @description  用“按钮”代替视频元素，屏蔽视频，点击按钮后才显示, 页面加载就将触发 senddurationmessage 函数, 创建文本框来显示输出信息。
// @author       Me
// @match        http://fileservice.webvpn.neusoft.edu.cn/*
// @match        http://fileservice.neusoft.edu.cn/*
// @grant        unsafeWindow
// @run-at       document-end
// ==/UserScript==

(function() {
    'use strict';
    const global = unsafeWindow;

    // 定义函数，用来将信息输出到文本框中
    function appendLog(text) {
      const logElement = document.querySelector('#log');
      const newLine = document.createElement('div');
      newLine.innerHTML = text;
      logElement.appendChild(newLine);
    }

// 隐藏 align="center" 的 p 元素内部所有内容
const videoWrapper = document.querySelector('p[align="center"]');
if (videoWrapper) {
    videoWrapper.querySelectorAll('*').forEach(el => {
        el.style.display = 'none'; // 或者使用 el.style.visibility = 'hidden';
    });
    const button = document.createElement('button');
    button.innerText = '显示视频';
    button.style.marginBottom = '20px';
    videoWrapper.parentNode.insertBefore(button, videoWrapper);

    button.addEventListener('click', () => {
        videoWrapper.querySelectorAll('*').forEach(el => {
            el.style.display = ''; // 或者使用 el.style.visibility = '';
        });
        button.style.display = 'none';
    });
}


    // 添加文本框用以显示输出信息
    const textBox = document.createElement('div');
    textBox.style.width = '100%';
    textBox.style.height = '300px';
    textBox.style.border = '1px solid black';
    textBox.style.overflow = 'auto';
    textBox.id = 'log';
    document.body.appendChild(textBox);
    appendLog('开始加载油猴脚本');

    // 触发 senddurationmessage 函数
    if (global.senddurationmessage) {
        global.senddurationmessage();
        setInterval(function() {
            global.senddurationmessage();
            appendLog('senddurationmessage 函数已触发');
        }, 800); // 30000每 30 秒触发一次函数
    } else {
        appendLog('senddurationmessage 函数未定义');
    }
})();

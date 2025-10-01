// ==UserScript==
// @name         自动刷新403页面
// @namespace    http://tampermonkey.net/
// @version      0.1
// @description  当页面出现403文字内容时，自动刷新网页 @author       You
// @match        https://newjw.neusoft.edu.cn/*
// @grant        none
// ==/UserScript==

(function() {
    'use strict';

    // 检查页面中是否有"403 Forbidden"文本
    if (document.body.textContent.includes("403 Forbidden")) {
        // 如果找到了，刷新页面
.reload();
    }

})();
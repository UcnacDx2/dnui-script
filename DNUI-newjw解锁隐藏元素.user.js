// ==UserScript==
// @name         DNUI-newjw解锁隐藏元素
// @namespace    none
// @version      1
// @description  Remove disable and display: none attributes from all elements on a page (on newjw)
// @match        http://newjw.neusoft.edu.cn/*
// @grant        none
// ==/UserScript==

(function() {
    'use strict';
    var elements = document.querySelectorAll('*[disabled], *[style*="display: none"]');
    for (var i = 0; i < elements.length; i++) {
        elements[i].removeAttribute('disabled');
        elements[i].removeAttribute('style');
    }
})();

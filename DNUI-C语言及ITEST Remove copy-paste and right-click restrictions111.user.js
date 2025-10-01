// ==UserScript==
// @name         DNUI-C语言及ITEST Remove copy/paste and right-click restrictions111
// @namespace    http://shenghuo.52jingsai.com/*11
// @version      1.2
// @description  Removes the copy/paste and right-click restrictions on http://cps.front.neucoding.com/
// @match        http://shenghuo.52jingsai.com/*
// @match        http*://itestcloud.unipus.cn/*
// @match        https://examstu.neumooc.com/*
// @match        http://cps.front.neucoding.com/*
// @grant        none
// ==/UserScript==

(function() {
    'use strict';


    document.addEventListener('paste', function(e) {
        e.stopPropagation();
    }, true);

    // Enable right-click
    document.addEventListener('contextmenu', function(e) {
        e.stopPropagation();
    }, true);

    // Enable Ctrl+C and Ctrl+V
    document.addEventListener('keydown', function(e) {
        if (e.ctrlKey && (e.keyCode === 67 || e.keyCode === 86)) {
            e.stopPropagation();
        }
    }, true);

    // Enable copy
    document.addEventListener('selectstart', function(e) {
        e.stopPropagation();
    }, true);


})();

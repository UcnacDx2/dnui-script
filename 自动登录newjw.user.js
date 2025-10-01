// ==UserScript==
// @name         自动登录newjw
// @namespace    sydney
// @version      1.0
// @description  自动填充账户和密码并点击登录按钮
// @match        http://newjw.neusoft.edu.cn/*
// @grant        none
// ==/UserScript==

(function() {
    'use strict';

    // 检查是否存在文末元素
    var btn_login = document.getElementById("btn_login");
    if (btn_login) {
        console.log("找到登录按钮");
        // 填充账户和密码
        var txt_asmcdefsddsd = document.getElementById("txt_asmcdefsddsd");
        var txt_pewerwedsdfsdff = document.getElementById("txt_pewerwedsdfsdff");
        var txt_psasas = document.getElementById("txt_psasas");
        txt_asmcdefsddsd.value = "22001010101"; // 账户
        console.log("填写账户为1234");
        // 触发txt_psasas的onfocus事件，显示出真正的密码输入框
        var event = new Event('focus');
        txt_psasas.dispatchEvent(event);
        console.log("触发onfocus事件");
        txt_pewerwedsdfsdff.value = "666666"; // 密码
//        console.log("填写密码为1234");



        // 点击登录按钮
        //btn_login.click();
        //console.log("点击登录按钮");
    }
})();
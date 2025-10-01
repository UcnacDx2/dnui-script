// ==UserScript==
// @name         东软选课助手
// @namespace    Sydney
// @version      1.0
// @description  在课程表页面上，如果某个课程的时间段包含可选的时间段，就在该时间段前面加上ok
// @match        http://newjw.neusoft.edu.cn/jwweb/wsxk/stu_xszx_chooseskbj.aspx*
// @match        http://newjw.neusoft.edu.cn/jwweb/znpk/KBFB_RXKBSel_rpt.aspx
// @match        http://proxytest.miku39.eu.org/sb.html
// @grant        none
// ==/UserScript==

(function() {
    'use strict';

    // 定义可选的时间段
    var optionalTimes = ["二[3-4节]", "二[7-8节]", "三[7-8节]", "三[9-10节]", "四[9-10节]", "五[9-10节]", "六[1-2节]", "六[3-4节]", "六[5-6节]", "六[7-8节]", "六[9-10节]", "日[1-2节]", "日[3-4节]", "日[5-6节]", "日[7-8节]", "日[9-10节]"];

    // 获取所有的课程单元格
    var cells = document.querySelectorAll("td[align=left]");

    // 遍历每个单元格
    for (var i = 0; i < cells.length; i++) {
        // 获取单元格的文本内容
        var text = cells[i].textContent;
        // 遍历可选的时间段
        for (var j = 0; j < optionalTimes.length; j++) {
            // 如果文本内容包含可选的时间段
            if (text.includes(optionalTimes[j])) {
                // 在该时间段前面加上ok
                text = text.replace(optionalTimes[j], "OKKKKK" + optionalTimes[j]);
            }
        }
        // 更新单元格的文本内容
        cells[i].textContent = text;
    }
})();
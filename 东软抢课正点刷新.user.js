// ==UserScript==
// @name     东软抢课正点刷新
// @version  2
// @grant    none
// @match    http://newjw.neusoft.edu.cn/*
// ==/UserScript==

// 定义一个函数，用于检测页面是否存在非正选时间的提示
function checkDiv() {
  // 获取页面中所有的div元素
  var divs = document.getElementsByTagName("div");
  // 遍历div元素，查找是否有非正选时间的提示
  for (var i = 0; i < divs.length; i++) {
    // 如果找到了非正选时间的提示，就在控制台打印“状态：非正选时间”
    if (divs[i].innerHTML == "非正选时间！") {
      console.log("状态：非正选时间");
        //refreshPage();
      // 返回true，表示找到了非正选时间的提示
      return true;
    }
  }
  // 如果没有找到非正选时间的提示，就返回false
    console.log("状态：没有找到非正选时间");
  return false;
}

// 定义一个函数，用于检测页面是否存在课程范围的文字
function checkTd() {
  // 获取页面中所有的td元素
  var tds = document.getElementsByTagName("td");
  // 遍历td元素，查找是否有课程范围的文字
  for (var i = 0; i < tds.length; i++) {
    // 如果找到了课程范围的文字，就在控制台打印“状态：正选开始”
    if (tds[i].innerHTML == "&ensp;课程范围") {
      console.log("状态：正选开始");
      // 返回true，表示找到了课程范围的文字
      return true;
    }
  }
  // 如果没有找到课程范围的文字，就返回false
  return false;
}

// 定义一个函数，用于检测系统时间是否到达21:14
function checkTime() {
  // 获取当前系统时间
  var now = new Date();
  // 获取当前系统时间的小时和分钟
  var hour = now.getHours();
  var minute = now.getMinutes();
  // 如果当前系统时间是21:14，就返回true
  if (hour == 08 && minute == 00) {
    return true;
  }
  // 如果当前系统时间不是21:14，就返回false
  return false;
}

// 定义一个函数，用于刷新页面并在控制台打印“正选开始”
function refreshPage() {
  // 在控制台打印“正选开始”
  console.log("刷新页面");
  // 刷新页面
    //document.getElementById('frmMain').src = '../wsxk/stu_xszx.aspx';
  window.location.href = "http://newjw.neusoft.edu.cn/jwweb/wsxk/stu_xszx.aspx";
}

// 定义一个变量，用于存储定时器的ID
var timer;

// 定义一个函数，用于启动定时器
function startTimer() {
  // 设置定时器，每隔1秒执行一次checkPage函数
  timer = setInterval(checkPage, 1000);
}

// 定义一个函数，用于停止定时器
function stopTimer() {
  // 清除定时器
  clearInterval(timer);
}

// 定义一个函数，用于检测页面和系统时间，并根据情况执行相应的操作
function checkPage() {

  // 检测页面是否存在非正选时间的提示
  var divExist = checkDiv();

   // 检测系统时间是否到达21:14
   var timeReach = checkTime();

   // 检测页面是否存在课程范围的文字
   var tdExist = checkTd();

   // 如果页面存在非正选时间的提示，并且系统时间到达21:14，就刷新一次页面，并在控制台打印“正选开始”
   if (divExist && timeReach) {
     refreshPage();
       // 如果页面不存在课程范围的文字，就继续刷新页面
       while (!tdExist) {
           refreshPage();
           console.log("不存在课程范围");
       }
     return;
   }

   // 如果页面不存在非正选时间的提示，并且系统时间不是21:14，就在控制台打印“已经是正选时间”
   if (!divExist && !timeReach) {
     stopTimer();
     console.log("已经是正选时间/非当前页面");
     return;
   }

   // 如果页面存在课程范围的文字，就停止定时器，并在控制台打印“正选开始”
   if (tdExist) {
     stopTimer();
     console.log("正选开始");
     return;
   }

}

// 启动定时器
startTimer();
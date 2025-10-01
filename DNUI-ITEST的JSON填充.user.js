// ==UserScript==
// @name         DNUI-ITEST的JSON填充
// @namespace    http://itestcloud.unipus.cn
// @version      1
// @description  Fill test answers from a JSON object in the testcloud platform of unipus education group.
// @match        *://itestcloud.unipus.cn/itest-api/itest/s/answer/*
// @grant        none
// ==/UserScript==

// 样式注入
function styleInject(css) {
    const style = document.createElement('style');
    style.type = 'text/css';
    style.textContent = css;
    document.head.appendChild(style);
}

// 悬浮按钮逻辑实现
(function() {
    'use strict';

    // 创建 div 容器
var container = document.createElement("div");
container.style.position = "fixed";
container.style.top = "50%";
container.style.right = "0";
container.style.transform = "translate(0, -50%)";
container.style.display = "flex";
container.style.alignItems = "center";
container.style.justifyContent = "center";
document.body.appendChild(container);

    // 创建文本输入框
    var inputBox = document.createElement("input");
    inputBox.type = "text";
    inputBox.style.border = "1px solid #0077FF";
    inputBox.style.borderRadius = "4px";
    inputBox.style.padding = "5px";
    inputBox.style.fontSize = "14px";
    inputBox.style.marginRight = "10px";
    container.appendChild(inputBox);

    // 创建悬浮按钮
    var button = document.createElement("button");
    button.innerHTML = "填写答案";
    button.style.padding = "10px";
    button.style.backgroundColor = "#0077FF";
    button.style.color = "white";
    button.style.border = "none";
    button.style.borderRadius = "4px";
    button.style.cursor = "pointer";
    button.style.outline = "none";
    container.appendChild(button);

    // 注入悬浮按钮的样式
    styleInject(`
        button:hover {
            background-color: #0052D9;
        }

        button:active {
            background-color: #0041B3;
        }
    `);

    // 点击按钮
    button.onclick = function() {
        if (inputBox.style.display === "none") {
            // 如果文本输入框是隐藏的，就显示它
            inputBox.style.display = "block";
            inputBox.focus();
        } else {
            // 如果文本输入框是显示的，就获取选中的input并填充
            inputBox.style.display = "none";
            var inputs = document.querySelectorAll('input[type="text"], input[type="radio"], input[type="checkbox"]');
            var json = JSON.parse(inputBox.value);
            json.forEach(function(item) {
                var input = Array.from(inputs).find(function(input) {
                    return input.getAttribute('qindex') === item.num.toString();
                });
                if (input) {
                    if (input.type === 'radio' || input.type === 'checkbox') {
                        // 如果是单选或多选题，摆烂

                    } else {
                        // 如果是填空题，填写指定答案
                        input.value = item.answer;
                        var event = new Event('input', {
                            bubbles: true,
                            cancelable: true
                        });
                        input.dispatchEvent(event);
                    }
                }
            });
        }
    };

    // 按下回车确认
    inputBox.onkeydown = function(e) {
        if (e.keyCode === 13) {
            button.click();
        }
    };
})();

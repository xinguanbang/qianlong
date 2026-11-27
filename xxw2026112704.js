// ==UserScript==
// @name         xxw
// @namespace    http://tampermonkey.net/
// @version      2.0
// @description  xxw
// @author       123
// @match        https://my.chsi.com.cn/archive/wap/gdjy/xj/*
// @icon         https://www.google.com/s2/favicons?sz=64&domain=chsi.com.cn
// @grant        none
// ==/UserScript==
(function() {
    'use strict';

    // 1. 定义需要替换的配置数据
    const updateConfig = {
        'school':'湖南文理学院',
        'major':'数学与应用数学',
        '民族': '汉族',
        '证件号码': '430621200609150158',
        '学制': '4年',
        '学历类别': '普通高等教育',
        '分院': '数理学院',
        '系所': '数理学院',
        '班级': '应数25102班',
        '学号': '202508010212',
        '入学日期': '2025年09月11日',
        '学籍状态': '在籍（注册学籍）',
       '预计毕业日期': '2029年06月20日',
    };

    const targetUl = document.querySelector('ul.gdjy-view-ul');


    if (targetUl) {
        for (const [labelName, newValue] of Object.entries(updateConfig)) {
            const allLeftDivs = targetUl.querySelectorAll('li > div.left');

            allLeftDivs.forEach(leftDiv => {
                if (leftDiv.textContent.trim() === labelName) {
                    console.log(labelName,newValue)
                    const rightDiv = leftDiv.nextElementSibling;
                    if (rightDiv && rightDiv.classList.contains('right')) {
                        rightDiv.textContent = newValue;
                    }
                } else if (leftDiv.textContent.trim() === "离校日期"){

                    const rightDiv = leftDiv.nextElementSibling;
                    rightDiv.textContent = updateConfig['预计毕业日期'];
                }
            });
        }
        if("预计毕业日期" in updateConfig) {


        }
    } else {
        console.warn('未找到目标元素');
    }
    const votePart = document.querySelector(".vote-part");
    document.querySelector(".yxmc").innerHTML = updateConfig.school
    document.querySelector(".top-card .des").innerHTML = `${updateConfig.major}　|　普通全日制`//xj-cc-lable
    document.querySelector(".top-card .xj-cc-lable").innerHTML = `本科`
    if (votePart) {
        votePart.style.display = "none";
    }
})();
// Populate the sidebar
//
// This is a script, and not included directly in the page, to control the total size of the book.
// The TOC contains an entry for each page, so if each page includes a copy of the TOC,
// the total size of the page becomes O(n**2).
class MDBookSidebarScrollbox extends HTMLElement {
    constructor() {
        super();
    }
    connectedCallback() {
        this.innerHTML = '<ol class="chapter"><li class="chapter-item expanded "><a href="index.html"><strong aria-hidden="true">1.</strong> SICP Python 描述 中文版</a></li><li class="chapter-item expanded "><a href="ch1.html"><strong aria-hidden="true">2.</strong> 第一章 使用函數構建抽象</a></li><li><ol class="section"><li class="chapter-item expanded "><a href="1.1.html"><strong aria-hidden="true">2.1.</strong> 1.1 引言</a></li><li class="chapter-item expanded "><a href="1.2.html"><strong aria-hidden="true">2.2.</strong> 1.2 編程元素</a></li><li class="chapter-item expanded "><a href="1.3.html"><strong aria-hidden="true">2.3.</strong> 1.3 定義新的函數</a></li><li class="chapter-item expanded "><a href="1.4.html"><strong aria-hidden="true">2.4.</strong> 1.4 實踐指南：函數的藝術</a></li><li class="chapter-item expanded "><a href="1.5.html"><strong aria-hidden="true">2.5.</strong> 1.5 控制</a></li><li class="chapter-item expanded "><a href="1.6.html"><strong aria-hidden="true">2.6.</strong> 1.6 高階函數</a></li></ol></li><li class="chapter-item expanded "><a href="ch2.html"><strong aria-hidden="true">3.</strong> 第二章 使用對象構建抽象</a></li><li><ol class="section"><li class="chapter-item expanded "><a href="2.1.html"><strong aria-hidden="true">3.1.</strong> 2.1 引言</a></li><li class="chapter-item expanded "><a href="2.2.html"><strong aria-hidden="true">3.2.</strong> 2.2 數據抽象</a></li><li class="chapter-item expanded "><a href="2.3.html"><strong aria-hidden="true">3.3.</strong> 2.3 序列</a></li><li class="chapter-item expanded "><a href="2.4.html"><strong aria-hidden="true">3.4.</strong> 2.4 可變數據</a></li><li class="chapter-item expanded "><a href="2.5.html"><strong aria-hidden="true">3.5.</strong> 2.5 面向對象編程</a></li><li class="chapter-item expanded "><a href="2.6.html"><strong aria-hidden="true">3.6.</strong> 2.6 實現類和對象</a></li><li class="chapter-item expanded "><a href="2.7.html"><strong aria-hidden="true">3.7.</strong> 2.7 泛用方法</a></li></ol></li><li class="chapter-item expanded "><a href="ch3.html"><strong aria-hidden="true">4.</strong> 第三章 計算機程序的構造和解釋</a></li><li><ol class="section"><li class="chapter-item expanded "><a href="3.1.html"><strong aria-hidden="true">4.1.</strong> 3.1 引言</a></li><li class="chapter-item expanded "><a href="3.2.html"><strong aria-hidden="true">4.2.</strong> 3.2 函數和所生成的過程</a></li><li class="chapter-item expanded "><a href="3.3.html"><strong aria-hidden="true">4.3.</strong> 3.3 遞歸數據結構</a></li><li class="chapter-item expanded "><a href="3.4.html"><strong aria-hidden="true">4.4.</strong> 3.4 異常</a></li><li class="chapter-item expanded "><a href="3.5.html"><strong aria-hidden="true">4.5.</strong> 3.5 組合語言的解釋器</a></li><li class="chapter-item expanded "><a href="3.6.html"><strong aria-hidden="true">4.6.</strong> 3.6 抽象語言的解釋器</a></li></ol></li><li class="chapter-item expanded "><a href="ch4.html"><strong aria-hidden="true">5.</strong> 第四章 分佈式和並行計算</a></li><li><ol class="section"><li class="chapter-item expanded "><a href="4.1.html"><strong aria-hidden="true">5.1.</strong> 4.1 引言</a></li><li class="chapter-item expanded "><a href="4.2.html"><strong aria-hidden="true">5.2.</strong> 4.2 分佈式系統</a></li><li class="chapter-item expanded "><a href="4.3.html"><strong aria-hidden="true">5.3.</strong> 4.3 並行計算</a></li></ol></li><li class="chapter-item expanded "><a href="ch5.html"><strong aria-hidden="true">6.</strong> 第五章 序列和協程</a></li><li><ol class="section"><li class="chapter-item expanded "><a href="5.1.html"><strong aria-hidden="true">6.1.</strong> 5.1 引言</a></li><li class="chapter-item expanded "><a href="5.2.html"><strong aria-hidden="true">6.2.</strong> 5.2 隱式序列</a></li><li class="chapter-item expanded "><a href="5.3.html"><strong aria-hidden="true">6.3.</strong> 5.3 協程</a></li></ol></li></ol>';
        // Set the current, active page, and reveal it if it's hidden
        let current_page = document.location.href.toString().split("#")[0].split("?")[0];
        if (current_page.endsWith("/")) {
            current_page += "index.html";
        }
        var links = Array.prototype.slice.call(this.querySelectorAll("a"));
        var l = links.length;
        for (var i = 0; i < l; ++i) {
            var link = links[i];
            var href = link.getAttribute("href");
            if (href && !href.startsWith("#") && !/^(?:[a-z+]+:)?\/\//.test(href)) {
                link.href = path_to_root + href;
            }
            // The "index" page is supposed to alias the first chapter in the book.
            if (link.href === current_page || (i === 0 && path_to_root === "" && current_page.endsWith("/index.html"))) {
                link.classList.add("active");
                var parent = link.parentElement;
                if (parent && parent.classList.contains("chapter-item")) {
                    parent.classList.add("expanded");
                }
                while (parent) {
                    if (parent.tagName === "LI" && parent.previousElementSibling) {
                        if (parent.previousElementSibling.classList.contains("chapter-item")) {
                            parent.previousElementSibling.classList.add("expanded");
                        }
                    }
                    parent = parent.parentElement;
                }
            }
        }
        // Track and set sidebar scroll position
        this.addEventListener('click', function(e) {
            if (e.target.tagName === 'A') {
                sessionStorage.setItem('sidebar-scroll', this.scrollTop);
            }
        }, { passive: true });
        var sidebarScrollTop = sessionStorage.getItem('sidebar-scroll');
        sessionStorage.removeItem('sidebar-scroll');
        if (sidebarScrollTop) {
            // preserve sidebar scroll position when navigating via links within sidebar
            this.scrollTop = sidebarScrollTop;
        } else {
            // scroll sidebar to current active section when navigating via "next/previous chapter" buttons
            var activeSection = document.querySelector('#sidebar .active');
            if (activeSection) {
                activeSection.scrollIntoView({ block: 'center' });
            }
        }
        // Toggle buttons
        var sidebarAnchorToggles = document.querySelectorAll('#sidebar a.toggle');
        function toggleSection(ev) {
            ev.currentTarget.parentElement.classList.toggle('expanded');
        }
        Array.from(sidebarAnchorToggles).forEach(function (el) {
            el.addEventListener('click', toggleSection);
        });
    }
}
window.customElements.define("mdbook-sidebar-scrollbox", MDBookSidebarScrollbox);

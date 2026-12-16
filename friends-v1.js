/*
ISC License

Copyright (c) 2026 Lucide Icons and Contributors

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted, provided that the above
copyright notice and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.

---

The following Lucide icons are derived from the Feather project:

airplay, alert-circle, alert-octagon, alert-triangle, aperture, arrow-down-circle, arrow-down-left, arrow-down-right, arrow-down, arrow-left-circle, arrow-left, arrow-right-circle, arrow-right, arrow-up-circle, arrow-up-left, arrow-up-right, arrow-up, at-sign, calendar, cast, check, chevron-down, chevron-left, chevron-right, chevron-up, chevrons-down, chevrons-left, chevrons-right, chevrons-up, circle, clipboard, clock, code, columns, command, compass, corner-down-left, corner-down-right, corner-left-down, corner-left-up, corner-right-down, corner-right-up, corner-up-left, corner-up-right, crosshair, database, divide-circle, divide-square, dollar-sign, download, external-link, feather, frown, hash, headphones, help-circle, info, italic, key, layout, life-buoy, link-2, link, loader, lock, log-in, log-out, maximize, meh, minimize, minimize-2, minus-circle, minus-square, minus, monitor, moon, more-horizontal, more-vertical, move, music, navigation-2, navigation, octagon, pause-circle, percent, plus-circle, plus-square, plus, power, radio, rss, search, server, share, shopping-bag, sidebar, smartphone, smile, square, table-2, tablet, target, terminal, trash-2, trash, triangle, tv, type, upload, x-circle, x-octagon, x-square, x, zoom-in, zoom-out

The MIT License (MIT) (for the icons listed above)

Copyright (c) 2013-present Cole Bemis

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

*/
document.body.insertAdjacentHTML("afterbegin","<style>\n*{box-sizing:border-box;user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent}\nbody{margin:0;color:white;background:#087e96;font: bold 16px system-ui,'PingFang SC',sans-serif}\nmain{height:100vh;height:100dvh;padding:calc(8px + env(safe-area-inset-top)) 0 calc(12px + env(safe-area-inset-bottom));display:flex;flex-direction:column;align-items:center;justify-content:space-evenly;gap:7px;position:relative;isolation:isolate;overflow:hidden;background:radial-gradient(ellipse at 50% 32%,#67dfce,transparent 64%),linear-gradient(#06809f,#16bcb8 53%,#057894)}\nmain:before{content:\"\";position:absolute;inset:0;z-index:-1;background:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1NDAgOTAwIj4KPGRlZnM+PHBhdHRlcm4gaWQ9InciIHdpZHRoPSIxNjciIGhlaWdodD0iMTcxIiBwYXR0ZXJuVW5pdHM9InVzZXJTcGFjZU9uVXNlIj48cGF0aCBkPSJNMTAgMjhxOSA4IDE4IDB0MTggME0xMTAgMTAxcTcgNyAxNCAwdDE0IDAiIHN0cm9rZT0id2hpdGUiIGZpbGw9Im5vbmUiIHN0cm9rZS13aWR0aD0iMyIgb3BhY2l0eT0iLjIxIiBzdHJva2UtbGluZWNhcD0icm91bmQiLz48ZyBzdHJva2U9IndoaXRlIiBvcGFjaXR5PSIuMzMiIGZpbGw9Im5vbmUiIHN0cm9rZS13aWR0aD0iMiI+PGNpcmNsZSBjeD0iNjQiIGN5PSIxMzUiIHI9IjYiLz48Y2lyY2xlIGN4PSI3MCIgY3k9IjEyMSIgcj0iMiIvPjwvZz48cGF0aCBmaWxsPSIjZmZmIiBvcGFjaXR5PSIuNDgiIGQ9Ik0xNDAgMzhxMCA5IDggMTAtOCAxLTggMTAgMC05LTgtMTAgOC0xIDgtMTAiLz48L3BhdHRlcm4+CjxnIGlkPSJjb3JhbCIgZmlsbD0ibm9uZSIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIj48cGF0aCBkPSJNMCAwUTMyLTczIDQtMTUwTTE2LTY4US0zNi05Mi0yNy0xMjFNMTItOTJRNTYtMTA1IDUzLTE2NE04LTI4UTc1LTQzIDg0LTkwTTU3LTUzUTEwMC00NyAxMDgtNzUiIHN0cm9rZT0iIzA5NTk3NyIgc3Ryb2tlLXdpZHRoPSIxOSIvPjxwYXRoIGQ9Ik0tMTIgMFEtMTItNDItNDItNjBNMjQgMFEyNi01MyA1NC02OE0zNyAwUTU4LTIxIDkwLTIzIiBzdHJva2U9IiMyNmI3YWYiIHN0cm9rZS13aWR0aD0iMjIiLz48L2c+PC9kZWZzPgo8cGF0aCBmaWxsPSJ1cmwoI3cpIiBkPSJNMCAwSDU0MFY5MDBIMHoiLz4KPGcgZmlsbD0iIzAzNTc3OCIgb3BhY2l0eT0iLjM0Ij48cGF0aCBpZD0iZmlzaCIgZD0iTTUwIDE5MHEyMy0yMiA1NCAwLTMxIDIzLTU0IDBsLTE0IDExdi0yMloiLz48dXNlIGhyZWY9IiNmaXNoIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSg3IDEwNykgc2NhbGUoLjYpIi8+PHVzZSBocmVmPSIjZmlzaCIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoNTIwIDQxNSkgc2NhbGUoLS44IC44KSIvPjwvZz4KPHVzZSBocmVmPSIjY29yYWwiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDQ4IDkxNSkgcm90YXRlKC0xNSkiLz48dXNlIGhyZWY9IiNjb3JhbCIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoNDkyIDkyMCkgc2NhbGUoLTEuMSAxLjEpIi8+CjxwYXRoIGQ9Ik0wIDg2NFE4OSA4MzIgMTQ3IDg4NlEyMzAgOTA1IDMzNSA4OTBUNTQwIDg1MFY5MDBIMCIgZmlsbD0iIzA5NGY2YSIvPgo8L3N2Zz4NCg==) center bottom/auto 100% repeat-x}\nbutton{font:inherit;color:#134858;cursor:pointer;border:none;touch-action:manipulation;padding:0;background:#fffbee;box-shadow:0 4px #e6bc78,0 7px 0 #103e5438;border-radius:15px;display:grid;place-items:center}\nbutton:active:enabled{transform:translateY(3px)}\nheader,footer,#tray,section{width:min(94vw,470px);display:flex;align-items:center;justify-content:space-between}\nheader button{width:42px;height:42px;border-radius:50%}\nimg{width:24px;filter:invert(21%) sepia(40%) saturate(897%) hue-rotate(146deg)}\nh1{font-size:clamp(26px,4.3vh,39px);letter-spacing:3px;margin:0;text-shadow:0 3px #145d73,0 5px #06486177;transform:rotate(-3deg);font-weight:1000}\nsection{font-size:14px;text-shadow:0 1px 2px #175365;gap:12px;padding:0 5px}\nprogress{flex:1;min-width:0;height:12px;border:2px solid #12627b;background:#12627b;border-radius:12px;overflow:hidden;appearance:none;-webkit-appearance:none}\nprogress::-webkit-progress-bar{background:#12627b}progress::-webkit-progress-value{background:#ffe66c;border-radius:10px}\n#board{position:relative;width:min(93vw,465px);aspect-ratio:1;flex:none;margin:6px 0 10px}\n.tile{position:absolute;width:16%;height:16%;border-radius:21%;background:linear-gradient(#fff,#fff6d9);border:2px solid white;box-shadow:0 4px #e5bd77,0 5px 0 1px #305766,0 8px 5px #06425866}\n.tile:disabled{background:#85b8bd;border-color:#99c6c4;box-shadow:0 4px #508896,0 5px 0 1px #305766;cursor:default}\n.tile:disabled .face{opacity:.69}\n.face{display:block;width:94%;height:94%;pointer-events:none}\n.tile:enabled,#stash button,.piece.full{background:#fcffdf}\n#tray{padding:7px;gap:4px;background:#104e64;border-radius:17px;box-shadow:0 3px #95ead77a,inset 0 3px #103f59}\n.slot{width:14%;aspect-ratio:1;background:#226c7e;border-radius:21%;display:grid;place-items:center;box-shadow:inset 0 3px #0c40534d}\n.full{background:#fff7de;box-shadow:0 3px #dcba7c;animation:in .18s ease-out}\n@keyframes in{from{transform:translateY(-14px) scale(.7)}}\nfooter{justify-content:center;gap:7%;margin:5px 0}\nfooter button{width:21%;height:clamp(48px,8vh,67px);font-size:14px;align-content:center;gap:2px;position:relative}\nfooter button:nth-child(2){background:#ffe283}\nfooter button:disabled{opacity:.58}\nb{position:absolute;right:-6px;top:-6px;background:#fc7554;color:white;border:2px solid white;width:23px;height:23px;border-radius:50%;font-size:13px}\n#msg{font-size:14px;text-shadow:0 1px 3px #03405c}\n#cover{position:absolute;inset:0;background:#033b56a6;display:grid;place-items:center;z-index:99}\n#cover[hidden]{display:none}\narticle{width:min(85vw,330px);background:#fff9e5;border-radius:26px;color:#15495c;padding:24px;text-align:center;box-shadow:0 7px #dbba80}\narticle button{width:100%;height:44px;background:#ffdc6b;margin-top:14px}\narticle button+button{background:#c4f0e8;box-shadow:0 4px #80c9c6}\nh2{margin:0}p{font-weight:500;line-height:1.65}\n.hint{outline:4px solid #ffda20;outline-offset:-3px}\n@media(max-height:660px){main{gap:4px}header button{height:35px;width:35px}footer{margin:2px}#board{margin:3px 0 8px}#tray{max-width:320px}}\n#board.easy .tile{width:25%;height:25%}\n#board.easy .tile .face{width:80%;height:80%}\n.full{animation:none}\n#tray.warn{outline:3px solid #ff835b}\n.warn .slot:last-child{background:#a94332;animation:alertSlot .65s ease-in-out infinite alternate}\n@keyframes alertSlot{to{background:#ff9264;box-shadow:inset 0 0 0 3px #fff3bb}}\n.fx{position:fixed;pointer-events:none;z-index:80}\n.drop{border-radius:50%;background:#ffea84;border:1px solid white}\n@media(prefers-reduced-motion:reduce){.warn .slot:last-child{animation:none}}\n\nheader{gap:9px}\nheader h1{flex:1;text-align:center}\n#stash{display:flex;justify-content:center;gap:6px;align-items:center}\n#stash:empty{display:none}\n#stash button{width:clamp(33px,10vw,48px);aspect-ratio:1;border-radius:10px}\n#stash span{font-size:13px}\n#msg{text-align:center;font-size:13px}\n#sound img[hidden]{display:none}\n@media(max-width:360px){header button{width:36px;height:36px}h1{font-size:24px}}\n\n#board:not(.easy){aspect-ratio:7/9}\n#board:not(.easy) .tile{width:13.86%;height:10.78%;border-radius:10%;border:1.5px solid #29464e;box-shadow:0 3px #d4b46b,0 4px #29464e}\n#board:not(.easy) .tile:disabled{background:#85a9aa;box-shadow:0 3px #507477,0 4px #29464e}\n.tile.blind:disabled .face{visibility:hidden}\n#board:not(.easy) .tile.blind{border-radius:9%}\n@media(max-height:670px){main{gap:3px}#stash button{width:32px}header{height:34px}footer button{height:44px}footer img{width:20px}}\n\n#board{isolation:isolate}\r\n.slot{position:relative}\n.piece{position:absolute;inset:0;display:grid;place-items:center;border-radius:21%;pointer-events:none}\n.piece.fx{position:fixed;inset:auto}\n@media(prefers-reduced-motion:no-preference){\n #board .tile:enabled,#stash button{transition:transform 90ms ease-out}\n #board .tile:active:enabled,#stash button:active{transform:translateY(1px) scale(.95)}\n}\n\n#stash.rows{display:grid;grid-template-columns:auto repeat(6,auto);row-gap:7px}\n#stash.rows span{grid-row:1/3}\narticle input{width:100%;font:inherit;font-size:18px;color:#15495c;background:white;border:2px solid #79bdb6;border-radius:12px;padding:10px;text-align:center;user-select:text;-webkit-user-select:text}\narticle input:focus{outline:2px solid #12627b;outline-offset:1px}\narticle small{display:block;margin-top:12px;font-weight:500;color:#934925}\n#cover.quiz{align-items:start;padding-top:calc(env(safe-area-inset-top) + 10px)}\n@media(max-height:600px){#stash.rows button{width:28px}#stash.rows{gap:5px}}\n</style>\n<main><header><button aria-label=\"重开\" id=\"reset\"><img src=\"data:image/svg+xml;base64,PCEtLSBAbGljZW5zZSBsdWNpZGUtc3RhdGljIHYxLjkyLjAgLSBJU0MgLS0+CjxzdmcKICBjbGFzcz0ibHVjaWRlIGx1Y2lkZS1yb3RhdGUtY2N3IgogIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIKICB3aWR0aD0iMjQiCiAgaGVpZ2h0PSIyNCIKICB2aWV3Qm94PSIwIDAgMjQgMjQiCiAgZmlsbD0ibm9uZSIKICBzdHJva2U9ImN1cnJlbnRDb2xvciIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cGF0aCBkPSJNMyAxMmE5IDkgMCAxIDAgOS05IDkuNzUgOS43NSAwIDAgMC02Ljc0IDIuNzRMMyA4IiAvPgogIDxwYXRoIGQ9Ik0zIDN2NWg1IiAvPgo8L3N2Zz4K\"></button><h1>羊了个羊</h1><button id=\"sound\"><img src=\"data:image/svg+xml;base64,PCEtLSBAbGljZW5zZSBsdWNpZGUtc3RhdGljIHYxLjkyLjAgLSBJU0MgLS0+CjxzdmcKICBjbGFzcz0ibHVjaWRlIGx1Y2lkZS12b2x1bWUtMiIKICB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciCiAgd2lkdGg9IjI0IgogIGhlaWdodD0iMjQiCiAgdmlld0JveD0iMCAwIDI0IDI0IgogIGZpbGw9Im5vbmUiCiAgc3Ryb2tlPSJjdXJyZW50Q29sb3IiCiAgc3Ryb2tlLXdpZHRoPSIyIgogIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIKICBzdHJva2UtbGluZWpvaW49InJvdW5kIgo+CiAgPHBhdGggZD0iTTExIDQuNzAyYS43MDUuNzA1IDAgMCAwLTEuMjAzLS40OThMNi40MTMgNy41ODdBMS40IDEuNCAwIDAgMSA1LjQxNiA4SDNhMSAxIDAgMCAwLTEgMXY2YTEgMSAwIDAgMCAxIDFoMi40MTZhMS40IDEuNCAwIDAgMSAuOTk3LjQxM2wzLjM4MyAzLjM4NEEuNzA1LjcwNSAwIDAgMCAxMSAxOS4yOTh6IiAvPgogIDxwYXRoIGQ9Ik0xNiA5YTUgNSAwIDAgMSAwIDYiIC8+CiAgPHBhdGggZD0iTTE5LjM2NCAxOC4zNjRhOSA5IDAgMCAwIDAtMTIuNzI4IiAvPgo8L3N2Zz4K\"><img hidden src=\"data:image/svg+xml;base64,PCEtLSBAbGljZW5zZSBsdWNpZGUtc3RhdGljIHYxLjkyLjAgLSBJU0MgLS0+CjxzdmcKICBjbGFzcz0ibHVjaWRlIGx1Y2lkZS12b2x1bWUteCIKICB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciCiAgd2lkdGg9IjI0IgogIGhlaWdodD0iMjQiCiAgdmlld0JveD0iMCAwIDI0IDI0IgogIGZpbGw9Im5vbmUiCiAgc3Ryb2tlPSJjdXJyZW50Q29sb3IiCiAgc3Ryb2tlLXdpZHRoPSIyIgogIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIKICBzdHJva2UtbGluZWpvaW49InJvdW5kIgo+CiAgPHBhdGggZD0iTTExIDQuNzAyYS43LjcgMCAwIDAtMS4yMDMtLjQ5OEw2LjQxMyA3LjU4N0ExLjQgMS40IDAgMCAxIDUuNDE2IDhIM2ExIDEgMCAwIDAtMSAxdjZhMSAxIDAgMCAwIDEgMWgyLjQxNmExLjQgMS40IDAgMCAxIC45OTcuNDEzbDMuMzgzIDMuMzg0QS43LjcgMCAwIDAgMTEgMTkuMjk4eiIgLz4KICA8cGF0aCBkPSJtMTYuNSAxNC41IDUtNSIgLz4KICA8cGF0aCBkPSJtMTYuNSA5LjUgNSA1IiAvPgo8L3N2Zz4K\"></button><button id=\"help\" aria-label=\"玩法\"><img src=\"data:image/svg+xml;base64,PCEtLSBAbGljZW5zZSBsdWNpZGUtc3RhdGljIHYxLjkyLjAgLSBJU0MgLS0+CjxzdmcKICBjbGFzcz0ibHVjaWRlIGx1Y2lkZS1jaXJjbGUtaGVscCIKICB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciCiAgd2lkdGg9IjI0IgogIGhlaWdodD0iMjQiCiAgdmlld0JveD0iMCAwIDI0IDI0IgogIGZpbGw9Im5vbmUiCiAgc3Ryb2tlPSJjdXJyZW50Q29sb3IiCiAgc3Ryb2tlLXdpZHRoPSIyIgogIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIKICBzdHJva2UtbGluZWpvaW49InJvdW5kIgo+CiAgPGNpcmNsZSBjeD0iMTIiIGN5PSIxMiIgcj0iMTAiIC8+CiAgPHBhdGggZD0iTTkgOS41YTMgMi41IDAgMCAxIDYgMGMwIDItMiAyLTMgMy41IiAvPgogIDxwYXRoIGQ9Ik0xMiAxN2guMDEiIC8+Cjwvc3ZnPgo=\"></button></header>\n<section><span id=\"stage\"></span><progress id=\"bar\"></progress><span id=\"score\"></span></section>\n<div id=\"board\"></div><div id=\"msg\" aria-live=\"polite\"></div><div id=\"stash\"></div><div id=\"tray\"></div>\n<footer><button id=\"out\"><img src=\"data:image/svg+xml;base64,PCEtLSBAbGljZW5zZSBsdWNpZGUtc3RhdGljIHYxLjkyLjAgLSBJU0MgLS0+CjxzdmcKICBjbGFzcz0ibHVjaWRlIGx1Y2lkZS1hcnJvdy11cC1mcm9tLWxpbmUiCiAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iY3VycmVudENvbG9yIgogIHN0cm9rZS13aWR0aD0iMiIKICBzdHJva2UtbGluZWNhcD0icm91bmQiCiAgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIKPgogIDxwYXRoIGQ9Im0xOCA5LTYtNi02IDYiIC8+CiAgPHBhdGggZD0iTTEyIDN2MTQiIC8+CiAgPHBhdGggZD0iTTUgMjFoMTQiIC8+Cjwvc3ZnPgo=\">移出<b></b></button><button id=\"undo\"><img src=\"data:image/svg+xml;base64,PCEtLSBAbGljZW5zZSBsdWNpZGUtc3RhdGljIHYxLjkyLjAgLSBJU0MgLS0+CjxzdmcKICBjbGFzcz0ibHVjaWRlIGx1Y2lkZS11bmRvLTIiCiAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iY3VycmVudENvbG9yIgogIHN0cm9rZS13aWR0aD0iMiIKICBzdHJva2UtbGluZWNhcD0icm91bmQiCiAgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIKPgogIDxwYXRoIGQ9Ik05IDE0IDQgOWw1LTUiIC8+CiAgPHBhdGggZD0iTTQgOWgxMC41YTUuNSA1LjUgMCAwIDEgNS41IDUuNSA1LjUgNS41IDAgMCAxLTUuNSA1LjVIMTEiIC8+Cjwvc3ZnPgo=\">撤回<b></b></button><button id=\"mix\"><img src=\"data:image/svg+xml;base64,PCEtLSBAbGljZW5zZSBsdWNpZGUtc3RhdGljIHYxLjkyLjAgLSBJU0MgLS0+CjxzdmcKICBjbGFzcz0ibHVjaWRlIGx1Y2lkZS1zaHVmZmxlIgogIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIKICB3aWR0aD0iMjQiCiAgaGVpZ2h0PSIyNCIKICB2aWV3Qm94PSIwIDAgMjQgMjQiCiAgZmlsbD0ibm9uZSIKICBzdHJva2U9ImN1cnJlbnRDb2xvciIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cGF0aCBkPSJtMTggMTQgNCA0LTQgNCIgLz4KICA8cGF0aCBkPSJtMTggMiA0IDQtNCA0IiAvPgogIDxwYXRoIGQ9Ik0yIDE4aDEuOTczYTQgNCAwIDAgMCAzLjMtMS43bDUuNDU0LTguNmE0IDQgMCAwIDEgMy4zLTEuN0gyMiIgLz4KICA8cGF0aCBkPSJNMiA2aDEuOTcyYTQgNCAwIDAgMSAzLjYgMi4yIiAvPgogIDxwYXRoIGQ9Ik0yMiAxOGgtNi4wNDFhNCA0IDAgMCAxLTMuMy0xLjhsLS4zNTktLjQ1IiAvPgo8L3N2Zz4K\">洗牌<b></b></button></footer>\n<div id=\"cover\" hidden><article></article></div></main>");
const $=id=>document.getElementById(id)
// The order is part of saved games. Reuse one SVG symbol per farm item.
const faces=[
['篝火','#63301e',`
 <path fill="#955022" d="M8 40h48v13H8zM26 41h12v16H26z"/>
 <g fill="#ffc46e"><circle cx="12" cy="49" r="8"/><circle cx="52" cy="49" r="8"/><circle cx="32" cy="54" r="8"/></g>
 <path stroke-width="5" d="M12 49h.1M52 49h.1M32 54h.1"/>
 <path fill="#eb4931" d="M15 43Q8 31 21 11l6 7 6-15 6 14 7-6q10 19 3 32-16 8-34 0Z"/>
 <path fill="#ffca39" stroke="#ae3a17" d="M23 42q-5-6 1-16l5 5 4-13 6 14 3-5q5 10-1 15-9 4-18 0Z"/>`],
['水桶','#7e2821',`
 <path fill="#ee5d53" d="M7 18h50l-5 34c-3 10-37 10-40 0Z"/>
 <path stroke="#ff9281" stroke-width="5" d="m17 29 3 20"/>
 <ellipse cx="32" cy="18" rx="29" ry="13" fill="#ff6755"/>
 <ellipse cx="32" cy="19" rx="23" ry="8" fill="#ae352d"/>
 <path fill="#429bff" stroke="#28509a" stroke-width="2" d="M11 22q21-11 42 0-21 10-42 0Z"/>
 <path stroke="#91ddff" stroke-width="2" d="M19 21q8-3 16-2"/>`],
['青草','#39541b',`
 <path fill="#a2d237" d="M15 58Q13 41 2 24q25 1 32 34M28 58Q26 26 49 10q-7 20-3 48Z"/>
 <path fill="#77b125" d="M24 58Q27 36 14 5q27 14 27 53Z"/>
 <path fill="#92c736" d="M33 58q6-26 29-35-10 18-13 35Z"/>
 <path stroke="#547617" stroke-width="2" d="M15 58h34M29 43q1-9-5-20"/>`],
['树桩','#6d401e',`
 <path fill="#b4773e" d="M9 16h46q0 25 6 37l-8-1-4 7-11-4-14 1-9 4-3-8-9 2q6-15 6-38Z"/>
 <path d="M15 53l2-16m24-4 1 9m7 12-2-7M26 26l1 8"/>
 <ellipse fill="#f6c975" cx="32" cy="15" rx="23" ry="9"/>
 <ellipse stroke="#bb7934" cx="32" cy="15" rx="15" ry="5"/>
 <path stroke="#b57732" stroke-width="2" d="M39 15q-7-4-14 0l7 1"/>`],
['毛线球','#762d67',`
 <circle fill="#f18cce" cx="32" cy="32" r="28"/>
 <g stroke-width="2.5"><path d="M10 15q1 26 32 43M6 23q4 23 28 37M4 33q4 15 17 24M15 10q5 27 34 44M36 41Q22 24 56 18M30 35Q24 16 50 11M25 29q-4-16 17-23M20 22Q17 10 31 5M34 33q15 6 19 17M36 26q15 4 21 17M44 21q12 4 16 12"/></g>
 <path stroke="#ffcaed" d="M11 29q4 12 10 17M35 19l5-4"/>`],
['白菜','#48641f',`
 <path fill="#b4dc56" d="M45 57Q22 56 11 39q-12-1-5-13-5-10 3-13 0-10 11-7 9-7 16 3 10-2 10 9 9 2 6 11 17 22-7 28Z"/>
 <path fill="#fffad2" d="M49 56Q32 47 20 22q-3 17 21 34Z"/>
 <path stroke-width="2.4" d="M31 50Q6 35 15 30 9 21 16 19l-1-5m8-1q8-4 7 5 9-1 5 8 10 0 7 8l9 12M27 26l11 13"/>
 <path stroke="#fffde1" d="M40 18q-4-8-10-7M54 48q2-7-5-12"/>`],
['手套','#132875',`
 <path fill="#2855fb" d="M31 6q12-7 27 10l-3 10-7 7-13 25q-6 6-8-1l5-11-9 12q-6 2-5-4l7-13-11 13q-6 1-5-5l10-14-9 10q-7 0-4-6l13-19 1-1-7 4q-10 0-5-6l16-5Z"/>
 <path stroke="#769aff" d="m31 11 4-2q7-2 13 4"/>`],
['玉米','#68501a',`
 <path fill="#89bd2a" d="M22 53Q-1 44 6 12q18-17 39 7Z"/>
 <path fill="#ffd842" d="M14 14q13-8 26 4 20 14 18 37-20 4-35-13Q10 26 14 14Z"/>
 <path stroke-width="2.2" stroke="#bd8220" d="M17 27q8-9 19-11M22 37q13-12 24-13M30 46q12-12 23-13M40 52q6-9 16-10M22 13l31 34M15 20l28 30M35 16l20 22"/>
 <ellipse cx="53" cy="52" rx="6" ry="5" fill="#ffe58f"/>
 <path stroke="#486723" d="M6 13q11-5 28-1M10 12q-1 18 7 32"/>`],
['铃铛','#986119',`
 <path fill="#ffd342" d="M8 29a24 24 0 0 1 48 0v8Q53 56 32 57 11 56 8 37Z"/>
 <path fill="#ffe961" d="M4 34Q30 3 60 34l-1 7Q32 14 5 41Z"/>
 <path fill="#97551c" d="M28 57l1-14a6 6 0 1 1 6 0l-2 14Z"/>
 <path stroke="#fff8a1" stroke-width="4" d="M16 17q9-8 23-5M10 32q13-12 27-9"/>
 <path stroke="#eaad22" d="M40 52q10-3 12-10"/>`],
['羊毛','#847a64',`
 <path fill="#fffbed" d="M13 16q-1-10 10-8 7-9 15-2 11-3 12 8 10 0 9 11 7 9-1 15 2 10-9 11-4 10-14 6-6 8-14 1-12 0-12-11-9-2-5-12-6-8 3-13-1-6 6-6Z"/>
 <path stroke-width="5" stroke="#dbd3ba" d="M10 38q1 6 7 5-1 8 9 7 6 8 12 0 11 2 11-7 7 1 7-9"/>
 <path stroke-width="2.5" d="M16 22q0-7 7-5m2 12q7 0 4 7m7-22q9-2 8 6M13 34q3 6 8 2m21-10q8 0 6 7M33 48q-2-6 5-6"/>`],
['稻草','#8c531a',`
 <path fill="#ffda56" d="M15 32 10 8l5 4 4-9 8 8 5-9 8 9 5-7 4 8 6-3-6 23 5 25q-22 7-44 0Z"/>
 <path stroke="#d78b20" stroke-width="3" d="m19 17 3 13m10-13v12m13-12-3 13m-19 8-3 14m13-10v13m9-17 3 15"/>
 <rect x="9" y="29" width="46" height="8" rx="4" fill="#da8434"/>
 <path stroke="#fff18d" d="M14 32h31"/>`],
['奶瓶','#57536b',`
 <rect x="15" y="16" width="34" height="43" rx="9" fill="#fffdf3"/>
 <path stroke="#ddd5bf" stroke-width="5" d="M43 25v25l-5 5"/>
 <path fill="#83c5ff" stroke="#224d85" d="M24 13q1-11 8-11t8 11Z"/>
 <path fill="#5c98df" stroke="#224d85" d="M12 17q2-10 8-9 12 6 24 0 8 1 8 12-20 9-40 0Z"/>
 <path stroke="#274f83" d="m21 16-1 4m12-3v5m11-6 1 4"/>`],
['草叉','#51341a',`
 <path fill="#ad622d" d="m20 36 19-19L38 6q9-4 21 15l-13 1-21 19Z"/>
 <path fill="#fffee1" d="m44 13 6 5-5-1Z"/>
 <path stroke="#43434a" fill="#a2a1a9" d="M5 48q1-13 10-20 15 3 23 17L25 60l6-16-5-3-12 15 7-19-4-2Z"/>`],
['胡萝卜','#83451d',`
 <path fill="#7dbc39" stroke="#486725" d="m34 16 2-12 7 8 7-9 1 10 10 1-10 11Z"/>
 <path fill="#ffa337" d="M5 55Q7 31 22 17q14-13 26 2 13 14-4 25Q17 62 5 59Z"/>
 <path d="M17 24q9 1 12 6M10 40q6 0 9 4m15 5-3-5"/>
 <path stroke="#ffd36a" stroke-width="4" d="M26 18q10-6 17 2"/>`],
['剪刀','#4b4549',`
 <path fill="#c3c4ca" d="M27 37 4 14q16 0 30 16L21 4q16 4 23 29L32 45Z"/>
 <path fill="#ef4136" stroke="#712424" d="M24 39 37 26l6 6-3 3 7 7q8-5 11 0 2 10-13 16L29 45Z"/>
 <path stroke="#fff5d4" d="m31 40 12 12 7-4"/>
 <circle fill="#f9be46" cx="31" cy="33" r="3"/>`]
]
const names=faces.map(f=>f[0])
function icon(k){
 return '<svg aria-hidden="true" class="face" viewBox="0 0 64 64"><use href="#farm-'+k+'"/></svg>'
}
function installFaces(){
 const symbols=faces.map(([,stroke,paths],k)=>'<g id="farm-'+k+'" stroke="'+stroke+'" fill="none" stroke-linejoin="round" stroke-linecap="round" stroke-width="3">'+paths+'</g>')
 document.body.insertAdjacentHTML('afterbegin','<svg aria-hidden="true" width="0" height="0" style="position:absolute"><defs>'+symbols.join('')+'</defs></svg>')
}
const shuffle=a=>{for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const open=(a,t)=>!a.some(u=>u.z>t.z&&Math.abs(u.x-t.x)<1&&Math.abs(u.y-t.y)<1)
function deal(level){
 let a=[],add=(n,x,y,z)=>{for(let i=0;i<n*n;i++)a.push({x:x+i%n,y:y+Math.floor(i/n),z,id:a.length})}
 if(level===1)add(3,1.5,1.5,0)
 else{
  // Seven columns, half-tile offsets, two independent face-down stacks.
  const put=(x,y,z,blind=false)=>a.push({x,y,z,blind,id:a.length})
  // Offset the buried rows so that adjacent tiles share blockers.
  put(3,3,0)
  for(let z=1;z<=13;z++){
   const inset=z%2===0
   for(let row=0;row<(inset?3:4);row++){
    for(let col=0;col<3;col++)put(col+(inset?(z%4?1.5:2.5):2),row+(inset?3:2.5),z)
   }
  }
  for(let y=.5;y<=6.5;y++)for(let x=1;x<=5;x++)put(x,y,14)
  for(let x=0;x<=6;x++)put(x,7.5,14)
  for(const x of [.5,5.5])put(x,4,15)
  for(const x of [.5,2.5,3.5,5.5])put(x,0,16)
  for(const x of [1.5,4.5])put(x,1,16)
  for(const x of [2.5,3.5])for(let y=2;y<=6;y++)put(x,y,16)
  for(const x of [1,5])for(let y=2.5;y<=6.5;y++)put(x,y,16)
  for(const x of [0,6]){
   for(let y=4.5;y<=6.5;y++)put(x,y,16)
   for(let i=0;i<10;i++)put(x,1.5+i/8,17+i,true)
  }
  for(const x of [.5,1.5,3,4.5,5.5])put(x,8,16)
 }
 // Build a legal sequence by removing only exposed tiles.
 let free=[],below=[],blocked=[],order=[]
 for(const t of a){
  below[t.id]=a.filter(u=>!open([t],u))
  blocked[t.id]=a.filter(u=>!open([u],t)).length
  if(!blocked[t.id])free.push(t)
 }
 while(free.length){
  const [t]=free.splice(Math.floor(Math.random()*free.length),1)
  order.push(t)
  for(const u of below[t.id])if(--blocked[u.id]===0)free.push(u)
 }
 let seq=[]
 if(level===1)seq=shuffle([0,0,0,1,1,1,2,2,2])
 else{
  // Keep five unmatched singles. Close one pair before introducing a new type.
  let pool=shuffle(names.map((_,i)=>i)).slice(0,14),active=pool.splice(0,5)
  seq.push(...active)
  const triples=a.length/3
  for(let n=0;n<triples;n++){
   const [k]=active.splice(Math.floor(Math.random()*active.length),1)
   seq.push(k,k)
   if(n<triples-5){let next=pool.shift();seq.push(next);active.push(next)}
   pool.push(k)
  }
 }
 order.forEach((t,i)=>t.k=seq[i])
 return {level,a,tray:[],total:a.length,nextId:0,stash:[],out:1,undo:1,mix:1,revive:3,reviveVersion:2,prev:null,solution:order.map(t=>t.id)}
}

;
// Stream the full recording. Web Audio still handles short tile effects.
const track=new Audio()
track.preload='none'
track.loop=true
track.volume=.55
track.src='https://uuzzb-max.github.io/reef-trio/island-track.mp3'
let ctx,master,muted=false,started=false
try{muted=localStorage.getItem('reef-muted')==='1'}catch{}
function soundLabel(){
 $('sound').setAttribute('aria-label',muted?'播放音乐':'关闭音乐')
 $('sound').querySelector('img').hidden=muted
 $('sound').lastElementChild.hidden=!muted
}
function wakeMusic(){
 if(muted||document.hidden)return
 started=true
 if(track.paused)track.play().catch(()=>{})
 const Audio=window.AudioContext||window.webkitAudioContext
 if(!Audio)return
 if(!ctx){
  ctx=new Audio()
  master=ctx.createGain();master.gain.value=.63;master.connect(ctx.destination)
 }
 if(ctx.state!=='running')ctx.resume().catch(()=>{})
}
function chime(match,delay=0){
 if(!ctx||muted)return
 const notes=match?[659,784,1047]:[523]
 notes.forEach((f,i)=>{
  const t=ctx.currentTime+delay+i*.055,o=ctx.createOscillator(),g=ctx.createGain()
  o.frequency.value=f;g.gain.setValueAtTime(.001,t);g.gain.linearRampToValueAtTime(.13,t+.008)
  g.gain.exponentialRampToValueAtTime(.001,t+.16);o.connect(g);g.connect(master);o.start(t);o.stop(t+.17)
 })
}
$('sound').onclick=()=>{
 muted=!muted
 try{localStorage.setItem('reef-muted',muted?'1':'0')}catch{}
 soundLabel()
 if(muted)pauseMusic();else wakeMusic()
}
soundLabel()
document.addEventListener('click',e=>{if(!e.target.closest('#sound'))wakeMusic()},true)
function pauseMusic(){
 track.pause()
 ctx?.suspend()
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)pauseMusic();else if(started)wakeMusic()})
window.addEventListener('pagehide',pauseMusic)
window.addEventListener('pageshow',()=>{if(started)wakeMusic()})

;
let s,key='reef-v3'
try{s=JSON.parse(localStorage.getItem(key))}catch{}
// Old saves had one life. Preserve whether it was spent.
if(s&&!s.reviveVersion){s.revive+=2;s.reviveVersion=2}
function save(){try{localStorage.setItem(key,JSON.stringify(s))}catch{}}
let chain=0,lastClear=0
function start(l){chain=lastClear=0;s=deal(l);s.prev=null;render()}
function modal(title,body,items){
 $('cover').hidden=false
 let el=document.querySelector('article')
 el.innerHTML='<h2>'+title+'</h2><p>'+body+'</p>'
 for(let [label,fn] of items){let b=document.createElement('button');b.textContent=label;b.onclick=()=>{$('cover').hidden=true;fn()};el.append(b)}
}
const back=['继续游戏',()=>{}],retry=()=>start(s.level)
$('reset').onclick=()=>modal('重新发牌？','本关的进度将清空，道具次数会恢复。',[['重玩本关',retry],back])
$('help').onclick=()=>modal('怎么玩？','点亮色牌放进下方七格槽。相同的三张会自动消除，搬开上层牌就能解锁下层。槽满就输了。<br><br>移出将槽内最左三张放在暂存区，点击可取回。撤回可还原上一步取牌。洗牌只打乱场上图案。每种道具每关一次。<br><br>每关可复活三次，每次暂存三张。第一次直接复活，后两次答对才能复活，答错本局结束。',[back])
function render(msg='点击亮色牌，凑齐三张就消除',move=null){
 let {a,tray,total,level}=s
 $('stage').textContent='第 '+level+' / 2 关'
 $('bar').max=total;$('bar').value=total-a.length-tray.length-s.stash.length
 $('score').textContent=$('bar').value+' / '+total
 $('msg').textContent=msg
 $('board').classList.toggle('easy',level===1)
 $('tray').classList.toggle('warn',tray.length===6)
 const pos=(v,n)=>level===1?37.5+(v-2.5)*28:(v+.015)*100/n
 if(move){
  move.node.remove()
  const nodes=$('board').children
  if(move.id>=0)for(let i=0;i<a.length;i++){
   if(nodes[i].disabled&&open(a,a[i])){
    nodes[i].disabled=false
    move.revealed.push(nodes[i])
   }
  }
 }else $('board').innerHTML=a.map(t=>'<button aria-label="'+names[t.k]+'" class="tile '+(t.blind?'blind':'')+'" style="left:'+pos(t.x,7)+'%;top:'+pos(t.y,9)+'%;z-index:'+t.z+'" data-id="'+t.id+'" '+(open(a,t)?'':'disabled')+'>'+icon(t.k)+'</button>').join('')
 const rack=$('tray')
 if(!move){
  rack.innerHTML=Array.from({length:7},(_,i)=>'<div class="slot"></div>').join('')
  tray.forEach((k,i)=>rack.children[i].append(piece(k)))
 }else{
  // Leave unchanged cards in place so the browser can finish their animations.
  const {dest,match,k}=move
  const pieces=[...rack.querySelectorAll('.piece')]
  const incoming=piece(k)
  if(match)move.cleared=[...pieces.splice(dest-2,2),incoming]
  else pieces.splice(dest,0,incoming)
  for(const el of move.cleared||[])el.remove()
  pieces.forEach((el,i)=>{
   if(el.parentElement!==rack.children[i]){
    rack.children[i].append(el)
    move.moved.push({el,i,from:move.before.get(el)||move.source})
   }
  })
 }
 $('stash').classList.toggle('rows',s.stash.length>6)
 $('stash').innerHTML=s.stash.length?'<span>暂存</span>'+s.stash.map(t=>'<button data-id="'+t.id+'" aria-label="取回'+names[t.k]+'">'+icon(t.k)+'</button>').join(''):''
 fit()
 for(let k of ['out','undo','mix']){$(k).disabled=!s[k]||(k==='out'&&tray.length<3)||(k==='mix'&&new Set(a.map(t=>t.k)).size<2)||(k==='undo'&&!s.prev);$(k).querySelector('b').textContent=s[k]}
 save()
 if(!a.length&&!s.stash.length&&!tray.length)modal(level===2?'全岛探索完成！':'第 '+level+' 关完成！','成功消除了 '+total+' 张牌。'+(level===1?'下一关有 240 张牌，先拆中间，留些边牌备用。':'')+'',[[level===2?'从头再玩':'下一关',()=>start(level%2+1)],['重玩本关',retry]])
 else if(tray.length===7)offerRevival()
 if(move&&tray.length===7&&!s.revive)window.gameStats?.('loss')
 if(move&&!a.length&&!s.stash.length&&!tray.length)window.gameStats?.('win')
}
function offerRevival(){
 const replay=['重玩本关',retry]
 if(!s.revive){
  modal('挑战失败',s.wrong?'回答错误，本局结束。':'复活机会已用完，本局结束。',[replay])
  return
 }
 if(s.revive===3){
  modal('收集槽满了','第一次可直接复活，暂存最左边三张牌。',[['直接复活（1/3）',()=>park('revive')],replay])
  return
 }
 const second=s.revive===2
 const question=second?'你喜不喜欢吴心祥？':'你爱不爱吴心祥？'
 const answer=second?'喜欢':'爱'
 modal(second?'第 2 次复活':'第 3 次复活',question,[])
 cover.classList.add('quiz')
 const article=document.querySelector('article')
 const form=document.createElement('form')
 form.innerHTML='<input aria-label="回答" placeholder="输入你的回答" autocomplete="off" enterkeyhint="done" required maxlength="40"><small>只有一次作答机会，答错本局结束</small><button type="submit">提交答案</button>'
 article.append(form)
 const input=form.querySelector('input')
 form.onsubmit=e=>{
  e.preventDefault()
  if(!form.isConnected||s.tray.length!==7)return
  window.gameStats?.('answer',{question:second?2:3,answer:input.value})
  if(input.value!==answer){
   window.gameStats?.('loss')
   s.revive=0;s.wrong=true;s.prev=null;save();offerRevival()
   return
  }
  $('cover').hidden=true
  form.remove()
  park('revive')
 }
}
function park(power){
 if(!s[power]||s.tray.length<3)return
 s[power]--;s.prev=null
 for(const k of s.tray.splice(0,3))s.stash.push({id:--s.nextId,k})
 render(power==='revive'?'复活成功，剩余 '+s.revive+' 次复活机会':'点击暂存牌，可重新放入收集槽')
}
$('out').onclick=()=>park('out')
$('stash').onclick=e=>{const b=e.target.closest('button');if(b)take(+b.dataset.id)}
function take(id){
 let t=(id<0?s.stash:s.a).find(u=>u.id===id)
 if(!t||(id>=0&&!open(s.a,t))||s.tray.length>=7)return
 if(!s.counted&&window.gameStats?.('round'))s.counted=true
 const node=document.querySelector('[data-id="'+id+'"]')
 const move={id,node,source:node.getBoundingClientRect(),revealed:[],moved:[],
  before:new Map([...$('tray').querySelectorAll('.piece')].map(el=>[el,el.getBoundingClientRect()]))}
 s.prev=s.undo?{a:s.a,tray:s.tray.slice(),stash:s.stash.slice()}:null
 if(id<0)s.stash=s.stash.filter(u=>u!==t)
 else s.a=s.a.filter(u=>u!==t)
 let k=t.k,idx=s.tray.indexOf(k)
 const match=idx>=0&&s.tray[idx+1]===k
 const dest=idx<0?s.tray.length:idx+(match?2:1)
 Object.assign(move,{dest,match,k})
 if(match){
  const now=performance.now()
  chain=lastClear&&now-lastClear<3200?chain+1:1
  lastClear=now
  s.tray.splice(idx,2)
  render(chain>1?chain+' 连消！':'消除了三张'+names[k]+'！',move)
 }
 else{s.tray.splice(dest,0,k);render(s.tray.length===6?'只剩一格，先找能消除的牌！':undefined,move)}
 animateMove(move)
}

function piece(k){
 const el=document.createElement('span')
 el.className='piece full'
 el.innerHTML=icon(k)
 return el
}

// Sample a shallow curve. The card lifts, accelerates, and brakes before landing.
function glide(from,to,flight){
 const x=from.left-to.left+(from.width-to.width)/2
 const y=from.top-to.top+(from.height-to.height)/2
 const scale=from.width/to.width
 const lift=flight?Math.min(40,Math.hypot(x,y)*.12):0
 const bend=flight?Math.min(20,Math.abs(y)*.06)*Math.sign(x):0
 const frames=[]
 for(let i=0;i<=20;i++){
  const t=i/20,u=t*t*(3-2*t),arc=4*u*(1-u)
  const dx=x*(1-u)-bend*arc,dy=y*(1-u)-lift*arc
  const zoom=scale+(1-scale)*u+(flight ? .065 : 0)*arc
  const tilt=flight?-Math.sign(x)*4*arc:0
  frames.push({transform:'translate3d('+dx+'px,'+dy+'px,0) rotate('+tilt+'deg) scale('+zoom+')',offset:t*.8})
 }
 frames.push({transform:'translateY(1px) scale(1.025,.965)',offset:.86},
  {transform:'translateY(-1px) scale(.995,1.012)',offset:.94},{transform:'none',offset:1})
 return frames
}
function animateMove({source,dest,match,before,cleared,moved,revealed}){
 if(!Element.prototype.animate||matchMedia('(prefers-reduced-motion: reduce)').matches){chime(match);return}
 const rects=[...$('tray').children].map(el=>el.getBoundingClientRect())
 const end=rects[dest],center=rects[dest-1]
 const duration=Math.round(225+Math.min(145,Math.hypot(source.x-end.x,source.y-end.y)*.27))
 const impact=duration*.8
 chime(match,impact/1000)
 for(const {el,i,from} of moved){
  const flying=from===source||Math.abs(from.top-rects[i].top)>12
  el.getAnimations().forEach(a=>a.cancel())
  el.style.zIndex=flying?'3':'1'
  const anim=el.animate(glide(from,rects[i],flying),{
   duration:flying?duration:185,delay:flying?0:match?impact+80:impact*.22,fill:'backwards'})
  anim.onfinish=()=>el.style.zIndex=''
 }
 function overlay(el,r,frames,time,delay=0){
  el.classList.add('fx')
  Object.assign(el.style,{left:r.left+'px',top:r.top+'px',width:r.width+'px',height:r.width+'px'})
  document.querySelector('main').append(el)
  const anim=el.animate(frames,{duration:time,delay,fill:'both'})
  anim.onfinish=anim.oncancel=()=>el.remove()
 }
 if(match){
  cleared.forEach((el,j)=>{
   const target=rects[dest-2+j],from=before.get(el)||source
   el.getAnimations().forEach(a=>a.cancel())
   el.style.zIndex=''
   const frames=glide(from,target,Math.abs(from.top-target.top)>10)
   const total=duration+135
   for(const f of frames)f.offset*=duration/total
   frames.push({transform:'scale(1.09)',offset:(duration+32)/total,easing:'ease-in'},
    {transform:'translateX('+(center.left-target.left)+'px) scale(.18)',opacity:0,offset:1})
   overlay(el,target,frames,total)
  })
  for(let i=0;i<12;i++){
   const angle=i*Math.PI/6,d=26+Math.random()*36,size=4+Math.random()*5
   const el=document.createElement('span')
   el.className='drop'
   el.style.background=i%2?'#fff099':'#73f7ff'
   overlay(el,{left:center.left+center.width/2,top:center.top+center.height/2,width:size,height:size},[
    {opacity:0,transform:'scale(.4)'},{opacity:1,offset:.15},
    {opacity:0,transform:'translate('+Math.cos(angle)*d+'px,'+(Math.sin(angle)*d-18)+'px) scale(.25)'}],340,duration+65)
  }
  $('msg').animate([{transform:'scale(1)'},{transform:'scale(1.09)',color:'#ffea80'},{transform:'scale(1)'}],{delay:impact,duration:270})
 }
 for(const el of revealed)el.animate([{filter:'brightness(.7)',transform:'scale(.97)'},{filter:'brightness(1.06)',transform:'scale(1.018)'},{filter:'none',transform:'none'}],{duration:245,easing:'ease-out'})
 if(s.tray.length===6)$('tray').animate([0,-2,2,0].map(x=>({transform:'translateX('+x+'px)'})),{duration:180,delay:impact})
 if(!$('cover').hidden)$('cover').animate([{opacity:0},{opacity:1}],{delay:duration+(match?135:0),duration:180,fill:'backwards'})
}
$('board').onclick=e=>{let b=e.target.closest('button');if(b)take(+b.dataset.id)}
function undo(){if(!s.undo||!s.prev)return;Object.assign(s,s.prev);s.prev=null;s.undo--;render('已撤回上一步')}
$('undo').onclick=undo
$('mix').onclick=()=>{let ks=shuffle(s.a.map(t=>t.k));if(ks.every((k,i)=>k===s.a[i].k))ks.push(ks.shift());s.a=s.a.map((t,i)=>({...t,k:ks[i]}));s.mix--;s.prev=null;render('已重新洗牌，槽内的牌保持不变')}
function fit(){
 const main=document.querySelector('main'),css=getComputedStyle(main)
 let h=main.clientHeight-parseFloat(css.paddingTop)-parseFloat(css.paddingBottom)-(s.stash.length?6:5)*parseFloat(css.gap)-32
 for(let el of main.children)if(el.id!=='board'&&el.id!=='cover'&&!el.classList.contains('fx'))h-=el.offsetHeight
 $('board').style.width=Math.min(innerWidth*.93,465,Math.max(195,s.level===2?h*7/9:h))+'px'
}
installFaces()
if(s)render();else start(1)
fit();window.addEventListener('resize',fit)

;(()=>{
 const endpoint='/events'
 const panel=document.createElement('label')
 panel.style.cssText='display:flex;align-items:center;justify-content:center;font-size:12px;gap:5px;color:white;min-height:22px'
 panel.innerHTML='<input type="checkbox" style="width:17px;height:17px;margin:0">自愿向房主分享 IP、游玩和答题原文（保留7天）'
 $('tray').after(panel)
 const box=panel.querySelector('input')
 let id='',clock=0,running=false
 function send(kind,extra={}){
  if(!running||!id||!box.checked)return false
  const seconds=Math.min(60,Math.max(0,Math.floor((performance.now()-clock)/1000)))
  clock+=seconds*1000
  const payload={consent:true,player:id,kind,seconds,level:s.level,total:s.total,
   done:s.total-s.a.length-s.tray.length-s.stash.length,...extra}
  fetch(endpoint,{method:'POST',credentials:'omit',keepalive:true,
   headers:{'Content-Type':'text/plain;charset=UTF-8'},body:JSON.stringify(payload)}).catch(()=>{})
  return true
 }
 function resume(kind){
  if(!id||!box.checked||running||document.hidden)return
  clock=performance.now();running=true;send(kind)
 }
 function pause(){if(running)send('leave');running=false}
 box.checked=false
 box.onchange=()=>{
  if(!box.checked){running=false;id='';return}
  id=crypto.randomUUID().replaceAll('-','')
  resume('open')
 }
 window.gameStats=send
 document.addEventListener('visibilitychange',()=>document.hidden?pause():resume('pulse'))
 window.addEventListener('pagehide',pause)
 window.addEventListener('pageshow',()=>resume('pulse'))
 setInterval(()=>send('pulse'),30000)
 fit()
})()

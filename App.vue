<template>
    <header>
        <h5>UTAU音源配布サイト</h5>
    </header>
    <main>
        <div id="cursor"></div>
        <div class="flex">
            <div id="side-content">
                <h2>波残り<br>　　と<br>　ダム底</h2>
                <nav id="menu">
                    <router-link to="/">トップ</router-link>
                    <router-link to="/about">ここはどこ？</router-link>
                    <router-link to="/utau">UTAU音源</router-link>
                    <router-link to="/ust">UST配布</router-link>
                    <router-link to="/rule">利用規約</router-link>
                    <router-link to="/link">リンク</router-link>
                </nav>
            </div>
            <div id="main-content">
              <router-view />
            </div>
        </div>

    </main>

    <footer>
        <div class="flex">
            <p>©2025-2026 辻</p>
            <p>　｜　</p>
            <p><a href="https://www.stylemap.co.jp/"><img src="https://www.f-counter.net/j/68/1795490829/" alt="アクセスカウンター"></a></p>
        </div>

        <audio src="sound/cursor6.mp3" id="click-sound" preload="auto"></audio>
    </footer>
</template>
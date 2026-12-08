<template>
    <div id="Top-display">
        <!--Top-->
        <div id="Top-Page">
            <h4 class="top-container">現在、【像音ナゴリ】【接路音ログ】【鯨歌うしお】を配布しています。</h4>
            <p class="top-container">
                ⚠ pc閲覧推奨です。<br>
                ⚠ 音源をご利用の前に<a href="rule.html">利用規約</a>をお読みください。<br>
                ⚠ このサイトは音声が流れます。
            </p>
            <!-- site-history -->
            <div class="top-container">
                <div id="site-history">
                    【更新履歴】
                    <div id="site-history-log">
                        2026/06/03 「鯨歌うしお」配布開始<br>
                        2026/04/14 「像音ナゴリ」「接路音ログ」の公開を再開<br>
                        2026/02/23 全ての音源を一時非公開<br>
                        2026/01/28 利用規約更新(配布素材関する規約追加, 全体的な規約改定)<br>
                        2026/01/08 利用規約更新(許容事項改定)<br>
                        2025/09/25 ust配布ページ,サイトバナー追加<br>
                        2025/06/17 「接路音ログ」配布開始<br>
                        2025/06/05 「像音ナゴリ」配布開始<br>
                        2025/06/05 サイト開設<br>
                    </div>
                </div>
            </div>
            <!-- background -->
            <div class="top-bg-container">
                <div class="top-bg-imag">
                    <img src="../imag/free/mo1.png" alt="" width="400px" style="filter: url(#disp2);">
                </div>
                <div class="top-bg-imag">
                    <img src="../imag/free/river.gif" style="width: 400px; height: 200px; filter: url(#disp1);">
                </div>
                <div class="top-bg-imag">
                    <img src="../imag/free/mo2.png" alt="" width="300px" height="200px"
                        style="filter:brightness(0.7) contrast(1.3) url(#disp3);">
                </div>
                <div class="top-bg-imag">
                    <img src="../imag/free/mo3.png" alt="" width="450px" height="250px"
                        style="filter: url(#disp4);">
                </div>
            </div>
            <!-- <•)))))>< -->
            <div class="top-bg-container">
                <div class="top-bg-fish">&lt;•)))))&gt;&lt;</div>
                <div class="top-bg-fish">&lt;•)))))&gt;&lt;</div>
                <div class="top-bg-fish">&gt;(((((•&gt;</div>
                <div class="top-bg-fish">&lt;•)))))&gt;&lt;</div>
                <div class="top-bg-fish">&lt;•)))))&gt;&lt;</div>
                <div class="top-bg-fish">&gt;(((((•&gt;</div>
                <div class="top-bg-fish">&lt;•)))))&gt;&lt;</div>
                <div class="top-bg-fish">&gt;(((((•&gt;</div>
            </div>
            <!-- displacementmap -->
            <svg style="position:absolute">
                <filter id="disp1">
                    <feImage href="/_under/imag/free/displacement.png" result="noise" />
                    <feDisplacementMap in="SourceGraphic" in2="noise" scale="-30" xChannelSelector="B"
                        yChannelSelector="G" />
                </filter>
                <filter id="disp2">
                    <feImage href="/_under/imag/free/mo1.png" result="noise" />
                    <feDisplacementMap in="SourceGraphic" in2="noise" scale="100" xChannelSelector="G"
                        yChannelSelector="B" />
                </filter>
                <filter id="disp3">
                    <feImage href="../imag/free/mo2.png" result="noise" />
                    <feDisplacementMap in="SourceGraphic" in2="noise" scale="100" xChannelSelector="G"
                        yChannelSelector="B" />
                </filter>
                <filter id="disp4">
                    <feImage href="../imag/free/mo3.png" result="noise" />
                    <feDisplacementMap in="SourceGraphic" in2="noise" scale="100" xChannelSelector="B" />
                </filter>
            </svg>
        </div>
    </div>
</template>

<style src="../css/Top.css"></style>
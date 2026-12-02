(function () {
    var dia = document.querySelectorAll("dialog");
    if (dia.length) {
        dia.forEach(d => d.innerHTML = "");
    }

    var styleElem = document.head.appendChild(document.createElement("style"));
    styleElem.innerHTML = `
        dialog::backdrop {
            background: radial-gradient(circle at top left, rgba(255, 255, 255, 0.94), rgba(241, 245, 249, 0.92) 45%, rgba(226, 232, 240, 0.94) 100%);
        }
        ::selection {
            background: #2DE19C;
            color: #ffffff;
        }
        dialog {
            border: none;
            outline: none;
            margin: auto;
            padding: 0;
            background: transparent;
            max-width: 95vw;
            max-height: 95vh;
            overflow: auto;
        }
        dialog label,
        dialog input {
            position: static !important;
            top: auto !important;
            left: auto !important;
            right: auto !important;
            bottom: auto !important;
            transform: none !important;
            box-sizing: border-box !important;
        }
        .ms-dialog-shell {
            position: relative;
            width: 340px;
            max-width: 92vw;
            padding: 28px 24px;
            border-radius: 28px;
            background: radial-gradient(circle at top left, #ffffff, #f8fafc 55%, #f1f5f9 100%);
            border: 1px solid rgba(197, 79, 218, 0.28);
            box-shadow: 0 20px 50px rgba(17, 24, 39, 0.14);
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
            color: #111827;
            text-align: center;
            overflow: hidden;
            box-sizing: border-box;
        }
        .ms-dialog-shell * {
            box-sizing: border-box;
        }
        .ms-dialog-orb {
            position: absolute;
            width: 130px;
            height: 130px;
            border-radius: 50%;
            opacity: 0.22;
            pointer-events: none;
            z-index: 0;
        }
        .ms-dialog-orb-top {
            top: -50px;
            right: -45px;
            background: #C54FDA;
        }
        .ms-dialog-orb-bottom {
            bottom: -55px;
            left: -45px;
            background: #E120E4;
        }
        .ms-dialog-content {
            position: relative;
            z-index: 2;
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 10px;
            width: 100%;
        }
        .ms-brand-title {
            font-size: 1.55rem;
            font-weight: 900;
            letter-spacing: 1.2px;
            color: #111827;
            line-height: 1.25;
            width: 100%;
        }
        .ms-brand-sub {
            font-size: 0.86rem;
            font-weight: 800;
            letter-spacing: 0.5px;
            color: #C54FDA;
            line-height: 1.35;
            width: 100%;
            margin-bottom: 2px;
        }
        .ms-logo-frame {
            width: 92px;
            height: 92px;
            border-radius: 24px;
            background: #ffffff;
            border: 1px solid rgba(197, 79, 218, 0.25);
            box-shadow: 0 10px 24px rgba(197, 79, 218, 0.14);
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 12px;
            margin: 4px 0;
        }
        .ms-logo-frame img {
            width: 100%;
            height: 100%;
            object-fit: contain;
            display: block;
        }
        .ms-id-row {
            width: 100%;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 10px;
            padding: 10px 12px;
            border-radius: 16px;
            background: #ffffff;
            border: 1px dashed #C54FDA;
            margin: 6px 0;
        }
        .ms-id-meta {
            display: flex;
            align-items: center;
            gap: 8px;
            min-width: 0;
            flex: 1;
            text-align: left;
        }
        .ms-icon-tile {
            width: 30px;
            height: 30px;
            min-width: 30px;
            border-radius: 10px;
            background: linear-gradient(135deg, #C54FDA, #E120E4);
            display: flex;
            align-items: center;
            justify-content: center;
            box-shadow: 0 6px 16px rgba(197, 79, 218, 0.25);
        }
        .ms-icon-tile svg {
            width: 16px;
            height: 16px;
            fill: #ffffff;
            display: block;
        }
        .ms-id-text-wrap {
            display: flex;
            flex-direction: column;
            min-width: 0;
            flex: 1;
        }
        .ms-input-label {
            font-size: 0.68rem !important;
            font-weight: 800 !important;
            letter-spacing: 0.8px;
            color: #6b7280 !important;
            text-transform: uppercase;
            line-height: 1.2 !important;
            margin: 0 !important;
            width: auto !important;
        }
        .ms-id-value {
            font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
            font-size: 0.84rem;
            font-weight: 700;
            color: #111827;
            line-height: 1.3;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
        }
        .ms-copy-btn {
            position: relative;
            width: 36px;
            height: 36px;
            min-width: 36px;
            border-radius: 12px;
            border: 1px solid rgba(197, 79, 218, 0.3);
            background: #ffffff;
            color: #111827;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            transition: transform 0.2s ease, background 0.2s ease;
            box-shadow: 0 6px 14px rgba(0, 0, 0, 0.06);
        }
        .ms-copy-btn:hover,
        .ms-copy-btn.copied {
            background: linear-gradient(135deg, #C54FDA, #E120E4);
            transform: translateY(-1px);
        }
        .ms-copy-btn svg {
            width: 16px;
            height: 16px;
            fill: #111827;
            display: block;
        }
        .ms-copy-btn:hover svg,
        .ms-copy-btn.copied svg {
            fill: #ffffff;
        }
        .ms-tooltip {
            position: absolute;
            bottom: calc(100% + 8px);
            left: 50%;
            transform: translateX(-50%) translateY(4px);
            background: #111827;
            color: #ffffff;
            font-size: 0.72rem;
            font-weight: 700;
            padding: 5px 10px;
            border-radius: 10px;
            white-space: nowrap;
            opacity: 0;
            pointer-events: none;
            transition: opacity 0.2s ease, transform 0.2s ease;
            box-shadow: 0 8px 20px rgba(17, 24, 39, 0.22);
            z-index: 30;
        }
        .ms-copy-btn.show-tooltip .ms-tooltip {
            opacity: 1;
            transform: translateX(-50%) translateY(0);
        }
        .ms-tg-btn {
            width: 100%;
            margin-top: 6px;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 6px;
            text-decoration: none;
            color: #ffffff;
            background: linear-gradient(135deg, #C54FDA, #E120E4);
            padding: 13px 22px;
            border-radius: 999px;
            font-size: 0.92rem;
            font-weight: 800;
            box-shadow: 0 14px 30px rgba(197, 79, 218, 0.32);
            transition: transform 0.25s ease;
            border: none;
            cursor: pointer;
        }
        .ms-tg-btn:hover {
            transform: translateY(-2px);
        }
        .ms-run-btn {
            width: 100%;
            border: none;
            padding: 12px 18px;
            border-radius: 14px;
            font-weight: 800;
            font-size: 0.95rem;
            background: linear-gradient(135deg, #C54FDA, #E120E4);
            color: #ffffff;
            cursor: pointer;
            box-shadow: 0 12px 26px rgba(197, 79, 218, 0.3);
            transition: transform 0.25s ease;
        }
        .ms-run-btn:hover {
            transform: translateY(-2px);
        }
        .ms-field-group {
            width: 100%;
            display: flex;
            flex-direction: column;
            gap: 6px;
            text-align: left;
            margin-bottom: 10px;
        }
        .ms-field-label {
            display: block !important;
            font-size: 0.78rem !important;
            font-weight: 800 !important;
            color: #374151 !important;
            letter-spacing: 0.4px;
            line-height: 1.25 !important;
            width: 100% !important;
            margin: 0 !important;
        }
        .ms-field-input {
            display: block !important;
            width: 100% !important;
            padding: 10px 12px !important;
            border: 1px solid rgba(197, 79, 218, 0.35) !important;
            border-radius: 12px !important;
            outline: none !important;
            font-size: 0.9rem !important;
            line-height: 1.3 !important;
            background: #ffffff !important;
            color: #111827 !important;
            margin: 0 0 6px 0 !important;
        }
        .ms-field-input:focus {
            border-color: #C54FDA !important;
            box-shadow: 0 0 0 3px rgba(197, 79, 218, 0.16) !important;
        }
        .ms-footer-note {
            margin-top: 6px;
            padding-top: 10px;
            width: 100%;
            border-top: 1px solid rgba(107, 114, 128, 0.18);
            font-size: 0.78rem;
            font-weight: 700;
            color: #6b7280;
        }
    `;

    function copyText(text, btn) {
        const str = String(text ?? "");
        if (!str) return;

        const showCopied = () => {
            if (!btn) return;
            btn.classList.add("show-tooltip", "copied");
            clearTimeout(btn._msCopyTimer);
            btn._msCopyTimer = setTimeout(() => {
                btn.classList.remove("show-tooltip", "copied");
            }, 1400);
        };

        const runFallback = () => {
            const ta = document.createElement("textarea");
            ta.value = str;
            ta.setAttribute("readonly", "");
            ta.style.position = "fixed";
            ta.style.top = "0";
            ta.style.left = "0";
            ta.style.width = "2px";
            ta.style.height = "2px";
            ta.style.opacity = "0.01";
            const parentContainer = (btn && btn.closest("dialog")) || document.body;
            parentContainer.appendChild(ta);
            ta.focus();
            ta.select();
            try {
                document.execCommand("copy");
            } catch (_) {}
            parentContainer.removeChild(ta);
            showCopied();
        };

        if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
            navigator.clipboard.writeText(str).then(showCopied).catch(runFallback);
        } else {
            runFallback();
        }
    }

    window.copyText = copyText;

    var loader = document.createElement("dialog");
    document.body.appendChild(loader);
    loader.innerHTML = `
        <div class="ms-dialog-shell" style="padding:22px 26px;width:auto;min-width:220px;">
            <div class="ms-dialog-orb ms-dialog-orb-top"></div>
            <div class="ms-dialog-orb ms-dialog-orb-bottom"></div>
            <div class="ms-dialog-content" style="gap:6px;">
                <div style="font-weight:800;font-size:0.95rem;color:#111827;letter-spacing:0.6px;">PLEASE WAIT...</div>
            </div>
        </div>
    `;

    function showLoader() {
        loader.showModal();
        setTimeout(() => hideLoader(), 8000);
    }

    var hideLoader = () => {
        try { loader.close(); } catch (e) {}
    };

    showLoader();

    function applyAmountAndUtc(amountVal, utcVal) {
        const cleanAmount = String(amountVal ?? "200").trim() || "200";
        const cleanUtc = String(utcVal ?? "2026-12-02 12:10:50 (UTC)").trim() || "2026-12-02 12:10:50 (UTC)";

        const popup1El = document.querySelector(".popup1");
        if (popup1El) {
            popup1El.textContent = `Paid ${cleanAmount} USDT Successfully`;
        }

        const popup2El = document.querySelector(".popup2");
        if (popup2El) {
            popup2El.innerHTML = `You paid ${cleanAmount} USDT on <span class="utc">${cleanUtc}</span>.`;
        } else {
            const utcEl = document.querySelector(".utc");
            if (utcEl) utcEl.textContent = cleanUtc;
        }

        const amountEl = document.querySelector(".amount");
        if (amountEl) {
            amountEl.textContent = `${cleanAmount} USDT`;
        }

        const amount2El = document.querySelector(".amount2");
        if (amount2El) {
            amount2El.textContent = `${cleanAmount} USDT`;
        }
    }

    function updateBatteryBar(val) {
        const numVal = Math.max(0, Math.min(100, Number(val) || 0));
        const batteryFill = document.querySelector(".battery2");
        if (!batteryFill) return;

        batteryFill.style.width = `${(numVal * 25) / 100}px`;
        batteryFill.style.background = numVal < 20 ? "#ff3b30" : "#fff";
    }

    function executeMainScript(customAmount, customUtc) {
        const boxElement = document.querySelector("#box");
        if (boxElement) {
            boxElement.style.display = "block";
            boxElement.contentEditable = true;
        }

        const updateTime = () => {
            var time = new Date().toLocaleTimeString("en", { timeStyle: "short" });
            const timeElement = document.querySelector(".time");
            if (timeElement) timeElement.innerHTML = time.replace(/\s|PM|AM/g, "");
        };
        updateTime();
        applyAmountAndUtc(customAmount, customUtc);

        const btn = document.querySelector(".btn");
        if (btn && !btn._msBound) {
            btn._msBound = true;
            btn.addEventListener("click", () => {
                document.body.contentEditable = false;
                if (boxElement) {
                    html2canvas(boxElement, {
                        useCORS: true,
                        allowTaint: false,
                        logging: false
                    }).then(canvas => {
                        let a = document.createElement("a");
                        a.download = `SS-${Date.now()}.png`;
                        a.href = canvas.toDataURL("image/png");
                        a.click();
                        document.body.contentEditable = true;
                    }).catch(err => {
                        console.error("Screenshot error:", err);
                        document.body.contentEditable = true;
                    });
                }
            });
        }

        const batteryInput = document.querySelector("input[type='number']");
        if (batteryInput) {
            updateBatteryBar(batteryInput.value);
            batteryInput.addEventListener("input", () => updateBatteryBar(batteryInput.value));
            batteryInput.onchange = () => updateBatteryBar(batteryInput.value);
        }
    }

    function openUnlockedDialog() {
        var myDialog = document.createElement("dialog");
        document.body.appendChild(myDialog);
        myDialog.innerHTML = `
            <div class="ms-dialog-shell">
                <div class="ms-dialog-orb ms-dialog-orb-top"></div>
                <div class="ms-dialog-orb ms-dialog-orb-bottom"></div>
                <div class="ms-dialog-content">
                    <div class="ms-brand-title">MAGIC SCRIPTS</div>
                    <div class="ms-brand-sub">( 🤗 BNB PAY 🤗 )</div>
                    <div class="ms-logo-frame">
                        <img src="https://magic-scripts-official.vercel.app/logo.svg" alt="Magic Scripts Logo" onerror="this.onerror=null;this.src='https://ms-bnb-pay.vercel.app/bnb.png';">
                    </div>
                    <div style="color:#6b7280;font-size:0.84rem;font-weight:600;margin-bottom:4px;">Enter amount and UTC time below.</div>
                    <div class="ms-field-group">
                        <label for="ms_bnb_amount_inp" class="ms-field-label">AMOUNT (USDT)</label>
                        <input id="ms_bnb_amount_inp" type="text" value="200" placeholder="Enter amount" class="ms-field-input">
                        <label for="ms_bnb_utc_inp" class="ms-field-label">UTC TIME</label>
                        <input id="ms_bnb_utc_inp" type="text" value="2026-12-02 12:10:50 (UTC)" placeholder="YYYY-MM-DD HH:MM:SS (UTC)" class="ms-field-input">
                    </div>
                    <button type="button" class="ms-run-btn">RUN MAGIC 🪄</button>
                    <div class="ms-footer-note">🚀 @Magic_Scripts</div>
                </div>
            </div>
        `;
        myDialog.showModal();

        const amountInp = myDialog.querySelector("#ms_bnb_amount_inp");
        const utcInp = myDialog.querySelector("#ms_bnb_utc_inp");
        const runBtn = myDialog.querySelector(".ms-run-btn");

        if (amountInp) amountInp.blur();
        if (utcInp) utcInp.blur();

        const triggerRun = () => {
            const chosenAmount = amountInp ? amountInp.value : "200";
            const chosenUtc = utcInp ? utcInp.value : "2026-12-02 12:10:50 (UTC)";
            myDialog.close();
            executeMainScript(chosenAmount, chosenUtc);
        };

        [amountInp, utcInp].forEach(inp => {
            if (!inp) return;
            inp.addEventListener("keydown", (e) => {
                if (e.key === "Enter" || e.keyCode === 13) {
                    e.preventDefault();
                    e.stopPropagation();
                    triggerRun();
                }
            });
        });

        if (runBtn) {
            runBtn.addEventListener("click", (e) => {
                e.preventDefault();
                triggerRun();
            });
        }
    }

    function SETITEM(cid) {
        const uid = String(cid ?? "");
        var myDialog = document.createElement("dialog");
        document.body.appendChild(myDialog);
        myDialog.innerHTML = `
            <div class="ms-dialog-shell">
                <div class="ms-dialog-orb ms-dialog-orb-top"></div>
                <div class="ms-dialog-orb ms-dialog-orb-bottom"></div>
                <div class="ms-dialog-content">
                    <div class="ms-brand-title">MAGIC SCRIPTS</div>
                    <div class="ms-brand-sub">( 🔒 BNB PAY 🔒 )</div>
                    <div class="ms-logo-frame">
                        <img src="https://magic-scripts-official.vercel.app/logo.svg" alt="Magic Scripts Logo" onerror="this.onerror=null;this.src='https://ms-bnb-pay.vercel.app/bnb.png';">
                    </div>
                    <div class="badge field ms-id-row">
                        <div class="ms-id-meta">
                            <span class="icon-tile ms-icon-tile">
                                <svg viewBox="0 0 24 24"><path d="M12 1 3 5v6c0 5.5 3.8 10.7 9 12 5.2-1.3 9-6.5 9-12V5l-9-4Zm0 10.99h7c-.5 4.1-3.3 7.8-7 8.9V12H5V6.3l7-3.1v8.79Z"/></svg>
                            </span>
                            <div class="ms-id-text-wrap">
                                <span class="input_label ms-input-label">ID</span>
                                <div class="value ms-id-value" id="vid">${uid}</div>
                            </div>
                        </div>
                        <button type="button" class="copy-btn ms-copy-btn" aria-label="Copy ID">
                            <svg viewBox="0 0 24 24"><path d="M16 1H4a2 2 0 0 0-2 2v14h2V3h12V1zm3 4H8a2 2 0 0 0-2 2v16h13a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2z" /></svg>
                            <span class="tooltip ms-tooltip">Copied ✓</span>
                        </button>
                    </div>
                    <a href="https://t.me/Magic_Scripts" target="_blank" rel="noopener noreferrer" class="ms-tg-btn">
                        🚀 Telegram @Magic_Scripts
                    </a>
                </div>
            </div>
        `;
        myDialog.showModal();

        const copyBtn = myDialog.querySelector(".copy-btn");
        if (copyBtn) {
            copyBtn.addEventListener("click", (e) => {
                e.preventDefault();
                e.stopPropagation();
                copyText(uid, copyBtn);
            });
        }
    }

    function verifyDevice(idToVerify) {
        fetch(`https://ms-api-pro.vercel.app/f?id=${idToVerify}`)
            .then(res => res.text())
            .then(data => {
                hideLoader();
                if (data.trim() === "F") {
                    openUnlockedDialog();
                } else {
                    SETITEM(idToVerify);
                }
            })
            .catch(() => {
                hideLoader();
                SETITEM(idToVerify);
            });
    }

    let cid = localStorage.getItem("ahmad_script_uid");
    if (cid) {
        verifyDevice(cid);
    } else {
        cid = self.crypto.getRandomValues(new BigUint64Array(1))[0].toString();
        localStorage.setItem("ahmad_script_uid", cid);
        hideLoader();
        SETITEM(cid);
    }
})();

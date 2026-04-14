document.addEventListener('DOMContentLoaded', () => {

    /* =========================================
       1. SCROLL REVEAL ANIMATION
       ========================================= */
    const revealElements = document.querySelectorAll('.reveal');
    
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        root: null,
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // Also trigger immediately for elements that might be in view
    setTimeout(() => {
        revealElements.forEach(el => {
            const rect = el.getBoundingClientRect();
            if (rect.top < window.innerHeight) {
                el.classList.add('visible');
            }
        });
    }, 100);

    /* =========================================
       2. TABS SWITCHER
       ========================================= */
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class
            tabBtns.forEach(b => b.classList.remove('active'));
            tabPanes.forEach(p => p.classList.remove('active'));

            // Add active class to clicked
            btn.classList.add('active');
            const targetId = btn.getAttribute('data-target');
            document.getElementById(targetId).classList.add('active');
        });
    });

    /* =========================================
       3. HERO MOCKUP ANIMATION
       ========================================= */
    const configString = "vless://e5b8d21c-4f9a-4b0d-9c31-1e9a2b8c7d6e@185.12.34.56:443?security=reality&sni=yahoo.com&fp=chrome&pbk=J8_L...&type=tcp&headerType=none#Happ_Premium";
    const typewriterEl = document.getElementById('typewriter');
    const connectBtn = document.getElementById('connect-btn');
    const graphEl = document.getElementById('graph');
    const graphBars = document.getElementById('graph-bars');
    const pingVal = document.getElementById('ping-val');
    const speedVal = document.getElementById('speed-val');
    
    let i = 0;
    
    // Typewriter effect
    function typeWriter() {
        if (i < 65) { // Type only part of it for speed
            typewriterEl.textContent += configString.charAt(i);
            i++;
            setTimeout(typeWriter, 15 + Math.random() * 20);
        } else {
            typewriterEl.textContent += "...#Happ_Premium";
            setTimeout(clickConnect, 800);
        }
    }

    // Connect animation
    function clickConnect() {
        connectBtn.textContent = "Connecting...";
        connectBtn.classList.add('active');
        
        setTimeout(() => {
            connectBtn.textContent = "Connected (VLESS/Reality)";
            connectBtn.style.background = "#27C93F";
            connectBtn.style.color = "#000";
            connectBtn.style.borderColor = "#27C93F";
            connectBtn.style.boxShadow = "0 0 15px rgba(39, 201, 63, 0.5)";
            
            startGraph();
        }, 1200);
    }

    // Graph and metrics animation
    function startGraph() {
        graphEl.classList.add('active');
        pingVal.textContent = "32";
        speedVal.textContent = "0.0";
        
        let speed = 0;
        const targetSpeed = 854; // Mbps
        
        // Count up speed
        const speedInterval = setInterval(() => {
            speed += Math.floor(Math.random() * 80) + 20;
            if (speed >= targetSpeed) {
                speed = targetSpeed;
                clearInterval(speedInterval);
                
                // Add fluctuating speed
                setInterval(() => {
                    const fl = targetSpeed + (Math.random() * 40 - 20);
                    speedVal.textContent = fl.toFixed(1);
                }, 1000);
            }
            speedVal.textContent = speed.toFixed(1);
        }, 50);

        // Generate bars continuously
        function generateBars() {
            graphBars.innerHTML = ''; // basic clear for demo
            for(let j=0; j<40; j++) {
                const bar = document.createElement('div');
                bar.className = 'graph-bar';
                // Initially random heights
                bar.style.height = `${Math.floor(Math.random() * 80) + 10}%`;
                graphBars.appendChild(bar);
            }
            
            // Randomize every 200ms
            setInterval(() => {
                const bars = graphBars.children;
                for(let j=0; j<bars.length; j++) {
                    // Trend mostly high
                    const h = Math.floor(Math.random() * 40) + 60;
                    bars[j].style.height = `${h}%`;
                }
            }, 200);
        }
        
        generateBars();
    }

    // Start hero animation after small delay
    setTimeout(typeWriter, 1500);

    /* =========================================
       4. ROUTING RADAR TERMINAL
       ========================================= */
    const terminalBody = document.getElementById('terminal-body');
    const radarInput = document.getElementById('radar-input');
    const radarBtn = document.getElementById('radar-btn');
    const tagBtns = document.querySelectorAll('.tag-btn');

    // Routing rules simulation
    const db = {
        'youtube': { status: 'VLESS', msg: 'Ограничения РКН: Обойдены. Доступно качество: 4K.' },
        'youtube.com': { status: 'VLESS', msg: 'Ограничения РКН: Обойдены. Доступно качество: 4K.' },
        'instagram': { status: 'VLESS', msg: 'Блокировка обойдена. Медиа загружаются мгновенно.' },
        'netflix': { status: 'VLESS', msg: 'Геоблок снят. Доступна полная библиотека.' },
        'chatgpt': { status: 'VLESS', msg: 'Доступ разрешен. Ошибок Access Denied нет.' },
        'discord': { status: 'VLESS', msg: 'Ограничения РКН: Обойдены. Голосовые каналы доступны (ping <40ms).' },
        'госуслуги': { status: 'Direct', msg: 'Сервис доступен без задержек. Локальный IP сохранен.' },
        'сбербанк': { status: 'Direct', msg: 'Сервис доступен без задержек. Локальный IP сохранен.' },
    };

    function addTerminalLine(html) {
        const line = document.createElement('div');
        line.className = 'term-line';
        line.innerHTML = html;
        terminalBody.appendChild(line);
        terminalBody.scrollTop = terminalBody.scrollHeight;
    }

    function processRouting(query) {
        if (!query.trim()) return;

        // User input echo
        addTerminalLine(`<span class="term-user">user@happ:~$</span> check-route ${query}`);
        
        // System processing
        setTimeout(() => {
            const key = query.toLowerCase().trim();
            const result = db[key];
            
            if (result) {
                if (result.status === 'VLESS') {
                    addTerminalLine(`[ <span class="term-sys">HAPP ROUTING</span> ]: ${query} -> <strong>Трафик направлен через VLESS.</strong>`);
                    setTimeout(() => {
                        addTerminalLine(`<span class="term-success">✓ ${result.msg}</span>`);
                    }, 400);
                } else {
                    addTerminalLine(`[ <span class="term-sys">HAPP ROUTING</span> ]: ${query} -> <span class="term-direct">Прямое подключение (Direct).</span>`);
                    setTimeout(() => {
                        addTerminalLine(`✓ ${result.msg}`);
                    }, 400);
                }
            } else {
                // Generic response
                addTerminalLine(`[ <span class="term-sys">HAPP ROUTING</span> ]: ${query} -> <strong>Трафик направлен через VLESS.</strong>`);
                setTimeout(() => {
                    addTerminalLine(`<span class="term-success">✓ Соединение защищено и маршрутизировано.</span>`);
                }, 400);
            }
            
            radarInput.value = '';
        }, 300);
    }

    // Input Events
    radarBtn.addEventListener('click', () => {
        processRouting(radarInput.value);
    });

    radarInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            processRouting(radarInput.value);
        }
    });

    tagBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const val = btn.getAttribute('data-query');
            processRouting(val);
        });
    });

});

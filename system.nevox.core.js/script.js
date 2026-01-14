// ============================================
// NEVOX PRO CORE SYSTEM v4.1
// ============================================

class NevoxProSystem {
    constructor() {
        this.version = '4.1.0';
        this.user = null;
        this.features = new Map();
        this.aiSuggestions = [];
        this.loaded = false;
        
        console.log(`🚀 NEVOX PRO v${this.version} Initialized`);
        this.init();
    }
    
    async init() {
        try {
            // 1. Show loading progress
            this.updateLoading(10, "Loading AI Brain...");
            
            // 2. Load user preferences
            await this.loadUser();
            this.updateLoading(30, "Analyzing your interests...");
            
            // 3. Load AI system
            await this.loadAI();
            this.updateLoading(50, "Preparing smart feed...");
            
            // 4. Load UI components
            await this.loadUI();
            this.updateLoading(70, "Applying Glass UI...");
            
            // 5. Load content
            await this.loadContent();
            this.updateLoading(90, "Almost ready...");
            
            // 6. Initialize features
            await this.initFeatures();
            this.updateLoading(100, "Welcome to NEVOX!");
            
            // 7. Hide loader and show app
            setTimeout(() => {
                this.hideLoader();
                this.showApp();
                this.startAISuggestions();
                this.initLazyLoad();
                this.initAutoShare();
            }, 500);
            
        } catch (error) {
            console.error('NEVOX Init Error:', error);
            this.showError(error);
        }
    }
    
    updateLoading(percent, message) {
        const fill = document.getElementById('progress-fill');
        const status = document.getElementById('loading-status');
        
        if (fill) fill.style.width = percent + '%';
        if (status) status.textContent = message;
    }
    
    hideLoader() {
        const loader = document.getElementById('ai-loader');
        if (loader) {
            loader.style.opacity = '0';
            setTimeout(() => {
                loader.style.display = 'none';
            }, 500);
        }
    }
    
    async loadUser() {
        // Load or create user profile
        this.user = {
            id: 'user_' + Date.now(),
            interests: [],
            behavior: []
        };
        
        // Try to load from localStorage
        const saved = localStorage.getItem('nevox_user');
        if (saved) {
            this.user = JSON.parse(saved);
        }
    }
    
    async loadAI() {
        // AI Suggestion Engine
        this.aiEngine = {
            analyze: (behavior) => {
                // Simple AI logic
                const suggestions = [
                    "Try our new Glass theme for better experience",
                    "Watch trending reels in your interest area",
                    "Connect with users who share similar interests",
                    "Enable auto-share to grow your audience",
                    "Check out AI-curated content just for you"
                ];
                return suggestions[Math.floor(Math.random() * suggestions.length)];
            },
            
            learn: (interaction) => {
                // Learn from user behavior
                this.user.behavior.push(interaction);
                localStorage.setItem('nevox_user', JSON.stringify(this.user));
            }
        };
    }
    
    async loadUI() {
        const root = document.getElementById('nevox-root');
        if (!root) return;
        
        // Create professional UI
        root.innerHTML = `
            <!-- HEADER -->
            <header class="glass" style="margin: 20px; padding: 15px 25px; display: flex; justify-content: space-between; align-items: center;">
                <div style="display: flex; align-items: center; gap: 15px;">
                    <div style="font-size: 1.8rem; font-weight: 800; background: linear-gradient(135deg, #00dbde, #fc00ff); -webkit-background-clip: text; background-clip: text; color: transparent;">
                        <i class="fas fa-brain"></i> NEVOX
                    </div>
                    <nav style="display: flex; gap: 20px;">
                        <a href="#" style="color: white; text-decoration: none; font-weight: 500;">Home</a>
                        <a href="#" style="color: white; text-decoration: none; font-weight: 500;">Explore</a>
                        <a href="#" style="color: white; text-decoration: none; font-weight: 500;">Reels</a>
                        <a href="#" style="color: white; text-decoration: none; font-weight: 500;">AI Tools</a>
                    </nav>
                </div>
                
                <div style="display: flex; align-items: center; gap: 15px;">
                    <!-- SEARCH -->
                    <div style="position: relative;">
                        <input type="text" placeholder="Search..." style="padding: 10px 15px; padding-left: 40px; background: rgba(255,255,255,0.1); border: 1px solid rgba(255,255,255,0.2); border-radius: 25px; color: white; width: 250px;">
                        <i class="fas fa-search" style="position: absolute; left: 15px; top: 12px; color: rgba(255,255,255,0.5);"></i>
                    </div>
                    
                    <!-- THEME TOGGLE -->
                    <button id="theme-toggle" style="background: none; border: none; color: white; font-size: 1.2rem; cursor: pointer;">
                        <i class="fas fa-moon"></i>
                    </button>
                    
                    <!-- USER MENU -->
                    <div style="width: 40px; height: 40px; border-radius: 50%; background: linear-gradient(135deg, #00dbde, #fc00ff); display: flex; align-items: center; justify-content: center; cursor: pointer;">
                        <i class="fas fa-user"></i>
                    </div>
                </div>
            </header>
            
            <!-- MAIN CONTENT -->
            <main style="display: grid; grid-template-columns: 250px 1fr 300px; gap: 20px; margin: 20px;">
                <!-- LEFT SIDEBAR -->
                <aside class="glass" style="padding: 20px;">
                    <h3 style="margin-bottom: 20px;"><i class="fas fa-compass"></i> Discover</h3>
                    <div style="display: flex; flex-direction: column; gap: 10px;">
                        <button class="sidebar-btn"><i class="fas fa-fire"></i> Trending</button>
                        <button class="sidebar-btn"><i class="fas fa-users"></i> Communities</button>
                        <button class="sidebar-btn"><i class="fas fa-video"></i> Live Now</button>
                        <button class="sidebar-btn"><i class="fas fa-gamepad"></i> Gaming</button>
                    </div>
                </aside>
                
                <!-- FEED -->
                <section>
                    <div class="glass" style="padding: 20px; margin-bottom: 20px;">
                        <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 15px;">
                            <div style="width: 50px; height: 50px; border-radius: 50%; background: linear-gradient(135deg, #00dbde, #fc00ff);"></div>
                            <input type="text" placeholder="What's on your mind?" style="flex: 1; padding: 12px; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); border-radius: 25px; color: white;">
                        </div>
                        <div style="display: flex; justify-content: space-between;">
                            <button style="padding: 8px 20px; background: rgba(0,219,222,0.2); border: 1px solid #00dbde; color: #00dbde; border-radius: 20px; cursor: pointer;">
                                <i class="fas fa-image"></i> Photo
                            </button>
                            <button style="padding: 8px 20px; background: rgba(252,0,255,0.2); border: 1px solid #fc00ff; color: #fc00ff; border-radius: 20px; cursor: pointer;">
                                <i class="fas fa-video"></i> Video
                            </button>
                            <button style="padding: 8px 20px; background: rgba(255,255,255,0.1); border: 1px solid rgba(255,255,255,0.2); color: white; border-radius: 20px; cursor: pointer;">
                                <i class="fas fa-paper-plane"></i> Post
                            </button>
                        </div>
                    </div>
                    
                    <!-- POSTS WILL LOAD HERE -->
                    <div id="feed-content"></div>
                </section>
                
                <!-- RIGHT SIDEBAR -->
                <aside class="glass" style="padding: 20px;">
                    <h3 style="margin-bottom: 20px;"><i class="fas fa-chart-line"></i> Live Stats</h3>
                    <div style="display: flex; flex-direction: column; gap: 15px;">
                        <div>
                            <div style="font-size: 2rem; font-weight: 800; background: linear-gradient(135deg, #00dbde, #fc00ff); -webkit-background-clip: text; background-clip: text; color: transparent;">
                                10.2K
                            </div>
                            <div style="font-size: 0.9rem; color: rgba(255,255,255,0.6);">Online Now</div>
                        </div>
                        <div>
                            <div style="font-size: 2rem; font-weight: 800;">1.4M</div>
                            <div style="font-size: 0.9rem; color: rgba(255,255,255,0.6);">Posts Today</div>
                        </div>
                    </div>
                </aside>
            </main>
        `;
        
        // Add CSS
        this.addStyles();
    }
    
    addStyles() {
        const style = document.createElement('style');
        style.textContent = `
            .sidebar-btn {
                padding: 10px 15px;
                background: rgba(255,255,255,0.05);
                border: 1px solid rgba(255,255,255,0.1);
                border-radius: 10px;
                color: white;
                text-align: left;
                cursor: pointer;
                transition: all 0.3s;
            }
            
            .sidebar-btn:hover {
                background: rgba(0,219,222,0.2);
                border-color: #00dbde;
            }
            
            .post-card {
                background: rgba(255,255,255,0.05);
                border-radius: 12px;
                padding: 20px;
                margin-bottom: 20px;
                border: 1px solid rgba(255,255,255,0.1);
            }
            
            .theme-dark {
                background: #0a0a0a;
                color: white;
            }
            
            .theme-light {
                background: #ffffff;
                color: #333;
            }
        `;
        document.head.appendChild(style);
    }
    
    async loadContent() {
        // Load sample posts
        const feed = document.getElementById('feed-content');
        if (!feed) return;
        
        const posts = [
            {
                user: "AI Department",
                time: "Just now",
                content: "NEVOX AI just got smarter! Now suggesting content based on your behavior patterns.",
                likes: 342,
                comments: 28
            },
            {
                user: "Tech News",
                time: "1 hour ago",
                content: "Breaking: NEVOX introduces Glass UI with blur effects and dynamic backgrounds.",
                likes: 189,
                comments: 45
            },
            {
                user: "Design Team",
                time: "3 hours ago",
                content: "Check out our new Reels feature! AI-curated short videos just for you.",
                likes: 567,
                comments: 89
            }
        ];
        
        posts.forEach(post => {
            const postHTML = `
                <div class="post-card glass">
                    <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 15px;">
                        <div style="width: 40px; height: 40px; border-radius: 50%; background: linear-gradient(135deg, #00dbde, #fc00ff);"></div>
                        <div>
                            <div style="font-weight: 600;">${post.user}</div>
                            <div style="font-size: 0.85rem; color: rgba(255,255,255,0.6);">${post.time}</div>
                        </div>
                    </div>
                    <p style="margin-bottom: 15px; line-height: 1.6;">${post.content}</p>
                    <div style="display: flex; gap: 20px; border-top: 1px solid rgba(255,255,255,0.1); padding-top: 15px;">
                        <button class="like-btn" style="background: none; border: none; color: rgba(255,255,255,0.7); cursor: pointer;">
                            <i class="fas fa-heart"></i> ${post.likes}
                        </button>
                        <button style="background: none; border: none; color: rgba(255,255,255,0.7); cursor: pointer;">
                            <i class="fas fa-comment"></i> ${post.comments}
                        </button>
                        <button style="background: none; border: none; color: rgba(255,255,255,0.7); cursor: pointer;">
                            <i class="fas fa-share"></i> Share
                        </button>
                    </div>
                </div>
            `;
            feed.innerHTML += postHTML;
        });
    }
    
    async initFeatures() {
        // Initialize all features
        this.features.set('ai-suggestions', true);
        this.features.set('auto-share', true);
        this.features.set('glass-ui', true);
        this.features.set('lazy-load', true);
        this.features.set('reels', true);
    }
    
    showApp() {
        console.log('NEVOX PRO is ready!');
        document.body.style.overflow = 'auto';
    }
    
    startAISuggestions() {
        // Show AI suggestions every 2 minutes
        setInterval(() => {
            const suggestion = this.aiEngine.analyze(this.user.behavior);
            this.showSuggestion(suggestion);
        }, 120000);
    }
    
    showSuggestion(text) {
        const panel = document.getElementById('ai-suggestion');
        const textEl = document.getElementById('suggestion-text');
        
        if (panel && textEl) {
            textEl.textContent = text;
            panel.style.display = 'block';
            
            // Auto hide after 30 seconds
            setTimeout(() => {
                panel.style.display = 'none';
            }, 30000);
        }
    }
    
    initLazyLoad() {
        // Lazy load reels when scrolled into view
        const reelsSection = document.getElementById('reels-section');
        if (reelsSection) {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                        this.loadReels();
                    }
                });
            });
            
            observer.observe(reelsSection);
        }
    }
    
    loadReels() {
        const grid = document.getElementById('reels-grid');
        if (!grid) return;
        
        // Sample reels
        const reels = [
            { title: "AI in Action", views: "10.2K" },
            { title: "Glass UI Demo", views: "8.7K" },
            { title: "Auto Share Test", views: "15.3K" }
        ];
        
        reels.forEach(reel => {
            const reelHTML = `
                <div class="glass" style="padding: 10px; border-radius: 12px;">
                    <div style="width: 100%; height: 200px; background: linear-gradient(135deg, #00dbde, #fc00ff); border-radius: 8px; margin-bottom: 10px;"></div>
                    <div style="font-weight: 600; margin-bottom: 5px;">${reel.title}</div>
                    <div style="font-size: 0.85rem; color: rgba(255,255,255,0.6);">
                        <i class="fas fa-eye"></i> ${reel.views} views
                    </div>
                </div>
            `;
            grid.innerHTML += reelHTML;
        });
    }
    
    initAutoShare() {
        // Setup auto-share functionality
        console.log('Auto-share system ready');
        
        // Example: Auto-share new posts
        document.addEventListener('postCreated', (event) => {
            this.shareToPlatforms(event.detail);
        });
    }
    
    shareToPlatforms(content) {
        const status = document.getElementById('share-status');
        if (status) {
            status.style.display = 'block';
            
            setTimeout(() => {
                status.style.display = 'none';
            }, 3000);
        }
    }
    
    showError(error) {
        const root = document.getElementById('nevox-root');
        if (root) {
            root.innerHTML = `
                <div style="position: fixed; top: 0; left: 0; width: 100%; height: 100%; display: flex; justify-content: center; align-items: center; background: #0a0a0a;">
                    <div class="glass" style="padding: 40px; text-align: center; max-width: 500px;">
                        <h2 style="color: #ff4757; margin-bottom: 20px;">
                            <i class="fas fa-exclamation-triangle"></i> System Error
                        </h2>
                        <p style="margin-bottom: 30px;">${error.message}</p>
                        <button onclick="location.reload()" style="padding: 10px 30px; background: linear-gradient(135deg, #00dbde, #fc00ff); color: white; border: none; border-radius: 25px; cursor: pointer;">
                            Reload NEVOX
                        </button>
                    </div>
                </div>
            `;
        }
    }
}

// Global functions
function applySuggestion() {
    alert('AI suggestion applied!');
    document.getElementById('ai-suggestion').style.display = 'none';
}

// Make available globally
window.NevoxProSystem = NevoxProSystem;
window.applySuggestion = applySuggestion;

class BookSwipeAppSupabase {
    constructor() {
        this.currentUser = null;
        this.currentUserId = null;
        this.books = [];
        this.currentIndex = 0;
        this.swipeHistory = [];
        this.sessionData = {
            interested: 0,
            notInterested: 0,
            total: 0
        };
        this.currentSessionId = null;
        
        this.initializeApp();
    }

    async initializeApp() {
        await this.loadBooks();
        this.setupEventListeners();
        this.showScreen('loginScreen');
    }

    async loadBooks() {
        // Load book list from Supabase Storage or hardcoded list
        this.books = [
            'as a man thinketh.webp',
            'Atomic_Habit_cover.webp',
            'Chatter__The_Voice_in_Our_Head.webp',
            'Complete_Works_of_Ram_Chandra.webp',
            'Designing_Destiny.webp',
            'Drive.webp',
            'Emotional_Intelligence.webp',
            'Essentialism.webp',
            'From_Anger_To_Love.webp',
            'Grit_The_Power_of_Passion_and_Perseverance.webp',
            'How_to_Win_Friends_and_Influence_People_cover.webp',
            'In_the_Company_of_Babuji.webp',
            'In_the_Defense_of_food.webp',
            'Kaizen.webp',
            'Man\'s_Search_for_Meaning_cover.webp',
            'Million_Dollar_Habits.webp',
            'Mindset.webp',
            'No_Mud_No_Lotus.webp',
            'Revealing_the_Personality.webp',
            'Sapiens__A_Brief_History_of_Humankind_cover.webp',
            'Spark.webp',
            'Spiritual_Anatomy_cover.webp',
            'Start_with_Why_cover.webp',
            'Talks_on_the_Gita.webp',
            'The_5_Seconds_Rule_cover.webp',
            'The_8th_Habit_cover.webp',
            'The_Alchemist_cover.webp',
            'The_Body__A_Guide_for_occupants.webp',
            'The_Brain_That_Changes_Itself.webp',
            'The_Circadian_Code.webp',
            'The_Heartfulness_Way.webp',
            'The_Innovators_Dilemma_cover.webp',
            'The_Joy_of_Movement.webp',
            'The_Man_Who_Mistook_his_wife_for_a_Hat_cover.webp',
            'The_Not_to_do_list.webp',
            'The_Oxygen_Advantage.webp',
            'The_Power_of_Paradox.webp',
            'The_Relaxation_Response.webp',
            'The_Willpower_Instinct_cover.webp',
            'The_Wisdom_Bridge_cover.webp',
            'Thinking_fast_and_Slow.webp',
            'What_to_Say_When_You_Talk_to_Yourself.webp',
            'Willpower.webp'
        ];
        
        this.sessionData.total = this.books.length;
    }

    setupEventListeners() {
        // Login form
        document.getElementById('loginForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleLogin();
        });

        // Logout button
        document.getElementById('logoutBtn').addEventListener('click', () => {
            this.handleLogout();
        });

        // Action buttons
        document.getElementById('backtrackBtn').addEventListener('click', () => {
            this.handleBacktrack();
        });

        document.getElementById('previousBtn').addEventListener('click', () => {
            this.handlePrevious();
        });

        // Summary screen buttons
        document.getElementById('viewHistoryBtn').addEventListener('click', () => {
            this.showHistory();
        });

        document.getElementById('restartBtn').addEventListener('click', () => {
            this.restartSession();
        });

        // Back to summary button
        document.getElementById('backToSummaryBtn').addEventListener('click', () => {
            this.showScreen('summaryScreen');
        });

        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (this.getCurrentScreen() === 'appScreen') {
                switch(e.key) {
                    case 'ArrowLeft':
                        e.preventDefault();
                        this.swipeCard('left');
                        break;
                    case 'ArrowRight':
                        e.preventDefault();
                        this.swipeCard('right');
                        break;
                    case 'Escape':
                        e.preventDefault();
                        this.handleBacktrack();
                        break;
                }
            }
        });
    }

    async handleLogin() {
        const userName = document.getElementById('userName').value.trim();
        if (!userName) return;

        try {
            // Check if user exists, create if not
            const { data: existingUser, error: fetchError } = await supabaseClient
                .from(TABLES.USERS)
                .select('*')
                .eq('username', userName)
                .single();

            if (fetchError && fetchError.code !== 'PGRST116') {
                console.error('Error fetching user:', fetchError);
                return;
            }

            if (existingUser) {
                this.currentUser = existingUser.username;
                this.currentUserId = existingUser.id;
                this.sessionData = {
                    interested: existingUser.interested_count || 0,
                    notInterested: existingUser.not_interested_count || 0,
                    total: this.books.length
                };
            } else {
                // Create new user
                const { data: newUser, error: createError } = await supabaseClient
                    .from(TABLES.USERS)
                    .insert([{ username: userName }])
                    .select()
                    .single();

                if (createError) {
                    console.error('Error creating user:', createError);
                    return;
                }

                this.currentUser = newUser.username;
                this.currentUserId = newUser.id;
                this.sessionData = { interested: 0, notInterested: 0, total: this.books.length };
            }

            // Create new session
            const { data: session, error: sessionError } = await supabaseClient
                .from(TABLES.SESSIONS)
                .insert([{ 
                    user_id: this.currentUserId,
                    total_books: this.books.length 
                }])
                .select()
                .single();

            if (sessionError) {
                console.error('Error creating session:', sessionError);
                return;
            }

            this.currentSessionId = session.id;

            document.getElementById('currentUser').textContent = `Welcome, ${this.currentUser}!`;
            
            await this.loadUserData();
            this.startNewSession();
            this.showScreen('appScreen');

        } catch (error) {
            console.error('Login error:', error);
            alert('Login failed. Please try again.');
        }
    }

    async handleLogout() {
        if (this.currentSessionId) {
            // End current session
            await supabaseClient
                .from(TABLES.SESSIONS)
                .update({ 
                    session_end: new Date().toISOString(),
                    is_completed: this.currentIndex >= this.books.length
                })
                .eq('id', this.currentSessionId);
        }

        this.currentUser = null;
        this.currentUserId = null;
        this.currentSessionId = null;
        this.currentIndex = 0;
        this.swipeHistory = [];
        this.sessionData = { interested: 0, notInterested: 0, total: this.books.length };
        
        document.getElementById('userName').value = '';
        this.showScreen('loginScreen');
    }

    startNewSession() {
        this.currentIndex = 0;
        this.swipeHistory = [];
        this.renderCards();
        this.updateProgress();
        this.updateActionButtons();
    }

    renderCards() {
        const cardStack = document.getElementById('cardStack');
        cardStack.innerHTML = '';

        // Show current card and next few cards
        const cardsToShow = Math.min(3, this.books.length - this.currentIndex);
        
        for (let i = 0; i < cardsToShow; i++) {
            const bookIndex = this.currentIndex + i;
            if (bookIndex >= this.books.length) break;

            const card = this.createCard(this.books[bookIndex], bookIndex, i);
            cardStack.appendChild(card);
        }

        // Add swipe event listeners to the top card
        const topCard = cardStack.querySelector('.card');
        if (topCard) {
            this.addSwipeListeners(topCard);
        }
    }

    createCard(bookName, bookIndex, zIndex) {
        const card = document.createElement('div');
        card.className = 'card';
        card.style.zIndex = 10 - zIndex;
        card.dataset.bookIndex = bookIndex;
        card.dataset.bookName = bookName;

        const img = document.createElement('img');
        // Use Supabase Storage URL
        img.src = this.getImageUrl(bookName);
        img.alt = this.getBookTitle(bookName);
        img.onerror = () => {
            card.innerHTML = `<div class="card-title">${this.getBookTitle(bookName)}</div>`;
        };

        const title = document.createElement('div');
        title.className = 'card-title';
        title.textContent = this.getBookTitle(bookName);

        card.appendChild(img);
        card.appendChild(title);

        return card;
    }

    getImageUrl(bookName) {
        // Get public URL from Supabase Storage
        const { data } = supabaseClient.storage
            .from(STORAGE_BUCKET)
            .getPublicUrl(bookName);
        return data.publicUrl;
    }

    getBookTitle(filename) {
        return filename
            .replace('.webp', '')
            .replace(/_/g, ' ')
            .replace(/\b\w/g, l => l.toUpperCase());
    }

    addSwipeListeners(card) {
        let startX = 0;
        let startY = 0;
        let currentX = 0;
        let currentY = 0;
        let isDragging = false;

        card.addEventListener('mousedown', (e) => {
            startX = e.clientX;
            startY = e.clientY;
            isDragging = true;
            card.style.transition = 'none';
        });

        card.addEventListener('mousemove', (e) => {
            if (!isDragging) return;
            
            currentX = e.clientX - startX;
            currentY = e.clientY - startY;
            
            const rotation = currentX * 0.1;
            card.style.transform = `translateX(${currentX}px) translateY(${currentY}px) rotate(${rotation}deg)`;
            
            if (Math.abs(currentX) > 50) {
                card.style.opacity = currentX > 0 ? '0.8' : '0.8';
            }
        });

        card.addEventListener('mouseup', () => {
            if (!isDragging) return;
            isDragging = false;
            
            const threshold = 100;
            if (Math.abs(currentX) > threshold) {
                this.swipeCard(currentX > 0 ? 'right' : 'left');
            } else {
                card.style.transition = 'transform 0.3s ease';
                card.style.transform = 'translateX(0) translateY(0) rotate(0deg)';
                card.style.opacity = '1';
            }
        });

        // Touch events for mobile
        card.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
            startY = e.touches[0].clientY;
            isDragging = true;
            card.style.transition = 'none';
        });

        card.addEventListener('touchmove', (e) => {
            if (!isDragging) return;
            
            currentX = e.touches[0].clientX - startX;
            currentY = e.touches[0].clientY - startY;
            
            const rotation = currentX * 0.1;
            card.style.transform = `translateX(${currentX}px) translateY(${currentY}px) rotate(${rotation}deg)`;
            
            if (Math.abs(currentX) > 50) {
                card.style.opacity = currentX > 0 ? '0.8' : '0.8';
            }
        });

        card.addEventListener('touchend', () => {
            if (!isDragging) return;
            isDragging = false;
            
            const threshold = 100;
            if (Math.abs(currentX) > threshold) {
                this.swipeCard(currentX > 0 ? 'right' : 'left');
            } else {
                card.style.transition = 'transform 0.3s ease';
                card.style.transform = 'translateX(0) translateY(0) rotate(0deg)';
                card.style.opacity = '1';
            }
        });
    }

    async swipeCard(direction) {
        const topCard = document.querySelector('.card');
        if (!topCard) return;

        const bookName = topCard.dataset.bookName;
        const bookIndex = parseInt(topCard.dataset.bookIndex);
        const action = direction === 'right' ? 'interested' : 'not-interested';

        try {
            // Save swipe to Supabase
            const { error } = await supabaseClient
                .from(TABLES.SWIPES)
                .insert([{
                    user_id: this.currentUserId,
                    book_name: bookName,
                    book_index: bookIndex,
                    action: action
                }]);

            if (error) {
                console.error('Error saving swipe:', error);
                return;
            }

            // Record the swipe locally
            this.swipeHistory.push({
                bookName,
                bookIndex,
                action,
                timestamp: new Date().toISOString()
            });

            // Update session data
            if (action === 'interested') {
                this.sessionData.interested++;
            } else {
                this.sessionData.notInterested++;
            }

            // Animate the card
            topCard.classList.add(direction === 'right' ? 'swipe-right' : 'swipe-left');
            
            setTimeout(() => {
                this.currentIndex++;
                this.updateProgress();
                this.updateActionButtons();
                
                if (this.currentIndex >= this.books.length) {
                    this.showSummary();
                } else {
                    this.renderCards();
                }
            }, 300);

        } catch (error) {
            console.error('Swipe error:', error);
        }
    }

    async handleBacktrack() {
        if (this.swipeHistory.length === 0) return;

        const lastSwipe = this.swipeHistory.pop();
        
        try {
            // Delete the last swipe from Supabase
            const { error } = await supabaseClient
                .from(TABLES.SWIPES)
                .delete()
                .eq('user_id', this.currentUserId)
                .eq('book_name', lastSwipe.bookName)
                .eq('action', lastSwipe.action)
                .order('timestamp', { ascending: false })
                .limit(1);

            if (error) {
                console.error('Error deleting swipe:', error);
                return;
            }

            // Update session data
            if (lastSwipe.action === 'interested') {
                this.sessionData.interested--;
            } else {
                this.sessionData.notInterested--;
            }

            this.currentIndex--;
            this.updateProgress();
            this.updateActionButtons();
            this.renderCards();

        } catch (error) {
            console.error('Backtrack error:', error);
        }
    }

    handlePrevious() {
        if (this.currentIndex > 0) {
            this.currentIndex--;
            this.updateProgress();
            this.updateActionButtons();
            this.renderCards();
        }
    }

    updateProgress() {
        const progress = ((this.currentIndex + 1) / this.books.length) * 100;
        document.getElementById('progressText').textContent = `${this.currentIndex + 1} of ${this.books.length}`;
        document.getElementById('progressFill').style.width = `${progress}%`;
    }

    updateActionButtons() {
        const backtrackBtn = document.getElementById('backtrackBtn');
        const previousBtn = document.getElementById('previousBtn');
        
        backtrackBtn.disabled = this.swipeHistory.length === 0;
        previousBtn.disabled = this.currentIndex === 0;
    }

    showSummary() {
        document.getElementById('totalBooks').textContent = this.sessionData.total;
        document.getElementById('interestedCount').textContent = this.sessionData.interested;
        document.getElementById('notInterestedCount').textContent = this.sessionData.notInterested;
        
        this.showScreen('summaryScreen');
    }

    async showHistory() {
        await this.renderHistory();
        this.showScreen('historyScreen');
    }

    async renderHistory() {
        const historyList = document.getElementById('historyList');
        historyList.innerHTML = '';

        if (this.swipeHistory.length === 0) {
            historyList.innerHTML = '<p style="text-align: center; color: #666; padding: 20px;">No swipe history available.</p>';
            return;
        }

        this.swipeHistory.forEach((swipe, index) => {
            const historyItem = document.createElement('div');
            historyItem.className = 'history-item';
            
            const img = document.createElement('img');
            img.src = this.getImageUrl(swipe.bookName);
            img.alt = this.getBookTitle(swipe.bookName);
            img.onerror = () => {
                img.style.display = 'none';
            };

            const info = document.createElement('div');
            info.className = 'history-item-info';
            info.innerHTML = `
                <div class="history-item-title">${this.getBookTitle(swipe.bookName)}</div>
                <div class="history-item-time">${new Date(swipe.timestamp).toLocaleString()}</div>
            `;

            const action = document.createElement('div');
            action.className = `history-item-action ${swipe.action}`;
            action.textContent = swipe.action === 'interested' ? 'Interested' : 'Not Interested';

            const editBtn = document.createElement('button');
            editBtn.className = 'history-item-edit';
            editBtn.textContent = 'Edit';
            editBtn.onclick = () => this.editSwipe(index);

            historyItem.appendChild(img);
            historyItem.appendChild(info);
            historyItem.appendChild(action);
            historyItem.appendChild(editBtn);

            historyList.appendChild(historyItem);
        });
    }

    async editSwipe(index) {
        const swipe = this.swipeHistory[index];
        const newAction = swipe.action === 'interested' ? 'not-interested' : 'interested';
        
        try {
            // Update in Supabase
            const { error } = await supabaseClient
                .from(TABLES.SWIPES)
                .update({ action: newAction })
                .eq('user_id', this.currentUserId)
                .eq('book_name', swipe.bookName)
                .eq('action', swipe.action);

            if (error) {
                console.error('Error updating swipe:', error);
                return;
            }

            // Update locally
            swipe.action = newAction;
            
            // Update session data
            if (newAction === 'interested') {
                this.sessionData.interested++;
                this.sessionData.notInterested--;
            } else {
                this.sessionData.interested--;
                this.sessionData.notInterested++;
            }
            
            // Re-render history
            this.renderHistory();

        } catch (error) {
            console.error('Edit error:', error);
        }
    }

    async loadUserData() {
        if (!this.currentUserId) return;

        try {
            // Load user's swipe history
            const { data: swipes, error } = await supabaseClient
                .from(TABLES.SWIPES)
                .select('*')
                .eq('user_id', this.currentUserId)
                .order('timestamp', { ascending: true });

            if (error) {
                console.error('Error loading user data:', error);
                return;
            }

            this.swipeHistory = swipes.map(swipe => ({
                bookName: swipe.book_name,
                bookIndex: swipe.book_index,
                action: swipe.action,
                timestamp: swipe.timestamp
            }));

            // Update session data
            this.sessionData.interested = swipes.filter(s => s.action === 'interested').length;
            this.sessionData.notInterested = swipes.filter(s => s.action === 'not-interested').length;

        } catch (error) {
            console.error('Load user data error:', error);
        }
    }

    restartSession() {
        this.startNewSession();
        this.showScreen('appScreen');
    }

    showScreen(screenId) {
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });
        document.getElementById(screenId).classList.add('active');
    }

    getCurrentScreen() {
        return document.querySelector('.screen.active').id;
    }
}

// Initialize the app when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new BookSwipeAppSupabase();
});

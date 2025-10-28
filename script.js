// Instagram Clone JavaScript
class InstagramClone {
    constructor() {
        this.initializeElements();
        this.bindEvents();
        this.initializeApp();
    }

    initializeElements() {
        // Like buttons
        this.likeButtons = document.querySelectorAll('.like-btn');
        
        // Bookmark buttons
        this.bookmarkButtons = document.querySelectorAll('.bookmark-btn');
        
        // Comment inputs
        this.commentInputs = document.querySelectorAll('.add-comment input');
        
        // Post buttons
        this.postButtons = document.querySelectorAll('.post-btn');
        
        // Follow buttons
        this.followButtons = document.querySelectorAll('.follow-btn');
        
        // Story items
        this.storyItems = document.querySelectorAll('.story-item');
        
        // Search input
        this.searchInput = document.querySelector('.search-bar input');
        
        // Header icons
        this.headerIcons = document.querySelectorAll('.header-icons .icon-btn');
    }

    bindEvents() {
        // Like functionality
        this.likeButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                this.toggleLike(e.target.closest('.like-btn'));
            });
        });

        // Bookmark functionality
        this.bookmarkButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                this.toggleBookmark(e.target.closest('.bookmark-btn'));
            });
        });

        // Comment functionality
        this.commentInputs.forEach(input => {
            input.addEventListener('input', (e) => {
                this.handleCommentInput(e.target);
            });
            
            input.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.postComment(e.target);
                }
            });
        });

        // Post comment buttons
        this.postButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                const input = e.target.closest('.add-comment').querySelector('input');
                this.postComment(input);
            });
        });

        // Follow functionality
        this.followButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                this.toggleFollow(e.target);
            });
        });

        // Story functionality
        this.storyItems.forEach(item => {
            item.addEventListener('click', (e) => {
                this.handleStoryClick(e.currentTarget);
            });
        });

        // Search functionality
        if (this.searchInput) {
            this.searchInput.addEventListener('input', (e) => {
                this.handleSearch(e.target.value);
            });
        }

        // Header icon functionality
        this.headerIcons.forEach(icon => {
            icon.addEventListener('click', (e) => {
                this.handleHeaderIconClick(e.target.closest('.icon-btn'));
            });
        });

        // Double tap to like
        this.addDoubleTapToLike();
    }

    initializeApp() {
        // Initialize like counts
        this.updateLikeCounts();
        
        // Initialize comment states
        this.initializeCommentStates();
        
        // Add loading states
        this.addLoadingStates();
        
        console.log('📸 Instagram Clone initialized!');
    }

    toggleLike(button) {
        const icon = button.querySelector('i');
        const isLiked = button.classList.contains('liked');
        
        if (isLiked) {
            button.classList.remove('liked');
            icon.classList.remove('fas');
            icon.classList.add('far');
            this.decreaseLikeCount(button);
        } else {
            button.classList.add('liked');
            icon.classList.remove('far');
            icon.classList.add('fas');
            this.increaseLikeCount(button);
            this.showHeartAnimation(button);
        }
    }

    toggleBookmark(button) {
        const icon = button.querySelector('i');
        const isBookmarked = button.classList.contains('bookmarked');
        
        if (isBookmarked) {
            button.classList.remove('bookmarked');
            icon.classList.remove('fas');
            icon.classList.add('far');
        } else {
            button.classList.add('bookmarked');
            icon.classList.remove('far');
            icon.classList.add('fas');
        }
    }

    handleCommentInput(input) {
        const postButton = input.closest('.add-comment').querySelector('.post-btn');
        const hasText = input.value.trim().length > 0;
        
        if (hasText) {
            postButton.classList.add('active');
        } else {
            postButton.classList.remove('active');
        }
    }

    postComment(input) {
        const commentText = input.value.trim();
        if (!commentText) return;

        const post = input.closest('.post');
        const commentsContainer = post.querySelector('.comments');
        
        // Create new comment element
        const newComment = document.createElement('div');
        newComment.className = 'comment';
        newComment.innerHTML = `
            <span class="username">you</span>
            <span class="comment-text">${commentText}</span>
        `;
        
        // Add comment to the comments section
        commentsContainer.appendChild(newComment);
        
        // Clear input
        input.value = '';
        input.closest('.add-comment').querySelector('.post-btn').classList.remove('active');
        
        // Show success feedback
        this.showNotification('Comment posted!', 'success');
    }

    toggleFollow(button) {
        const isFollowing = button.textContent === 'Following';
        
        if (isFollowing) {
            button.textContent = 'Follow';
            button.style.color = '#0095f6';
        } else {
            button.textContent = 'Following';
            button.style.color = '#8e8e8e';
        }
    }

    handleStoryClick(storyItem) {
        if (storyItem.classList.contains('add-story')) {
            this.showNotification('Add story feature coming soon!', 'info');
        } else {
            this.showStoryViewer(storyItem);
        }
    }

    showStoryViewer(storyItem) {
        const username = storyItem.querySelector('.story-username').textContent;
        this.showNotification(`Viewing ${username}'s story`, 'info');
        
        // Add story viewed effect
        storyItem.style.opacity = '0.6';
        setTimeout(() => {
            storyItem.style.opacity = '1';
        }, 2000);
    }

    handleSearch(query) {
        if (query.length > 2) {
            console.log('Searching for:', query);
            // In a real app, this would make an API call
        }
    }

    handleHeaderIconClick(iconButton) {
        const icon = iconButton.querySelector('i');
        
        if (icon.classList.contains('fa-compass')) {
            this.showNotification('Explore page coming soon!', 'info');
        } else if (icon.classList.contains('fa-heart')) {
            this.showNotification('Activity page coming soon!', 'info');
        } else if (icon.classList.contains('fa-user')) {
            this.showNotification('Profile page coming soon!', 'info');
        }
    }

    addDoubleTapToLike() {
        const postImages = document.querySelectorAll('.post-image');
        
        postImages.forEach(image => {
            let tapCount = 0;
            let tapTimer;
            
            image.addEventListener('click', (e) => {
                tapCount++;
                
                if (tapCount === 1) {
                    tapTimer = setTimeout(() => {
                        tapCount = 0;
                    }, 300);
                } else if (tapCount === 2) {
                    clearTimeout(tapTimer);
                    tapCount = 0;
                    
                    const likeButton = e.target.closest('.post').querySelector('.like-btn');
                    if (!likeButton.classList.contains('liked')) {
                        this.toggleLike(likeButton);
                    }
                }
            });
        });
    }

    increaseLikeCount(likeButton) {
        const post = likeButton.closest('.post');
        const likesElement = post.querySelector('.likes-count');
        const currentLikes = parseInt(likesElement.textContent.replace(/[^\d]/g, ''));
        const newLikes = currentLikes + 1;
        
        likesElement.textContent = this.formatNumber(newLikes) + ' likes';
    }

    decreaseLikeCount(likeButton) {
        const post = likeButton.closest('.post');
        const likesElement = post.querySelector('.likes-count');
        const currentLikes = parseInt(likesElement.textContent.replace(/[^\d]/g, ''));
        const newLikes = Math.max(0, currentLikes - 1);
        
        likesElement.textContent = this.formatNumber(newLikes) + ' likes';
    }

    formatNumber(num) {
        if (num >= 1000000) {
            return (num / 1000000).toFixed(1) + 'M';
        } else if (num >= 1000) {
            return (num / 1000).toFixed(1) + 'K';
        }
        return num.toString();
    }

    showHeartAnimation(likeButton) {
        likeButton.classList.add('heart-animation');
        setTimeout(() => {
            likeButton.classList.remove('heart-animation');
        }, 300);
    }

    updateLikeCounts() {
        const likesElements = document.querySelectorAll('.likes-count');
        likesElements.forEach(element => {
            const likes = Math.floor(Math.random() * 5000) + 100;
            element.textContent = this.formatNumber(likes) + ' likes';
        });
    }

    initializeCommentStates() {
        this.commentInputs.forEach(input => {
            this.handleCommentInput(input);
        });
    }

    addLoadingStates() {
        // Add loading states to images
        const images = document.querySelectorAll('img');
        images.forEach(img => {
            img.addEventListener('load', () => {
                img.style.opacity = '1';
            });
            
            img.style.opacity = '0';
            img.style.transition = 'opacity 0.3s ease';
        });
        
        // Ensure fallback elements are ready
        const fallbacks = document.querySelectorAll('.avatar-fallback, .post-fallback');
        fallbacks.forEach(fallback => {
            fallback.style.opacity = '1';
            fallback.style.display = 'none'; // Hidden by default, shown on image error
            fallback.style.visibility = 'visible';
        });
    }

    showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
            <span>${message}</span>
        `;
        
        // Add styles
        notification.style.cssText = `
            position: fixed;
            top: 80px;
            right: 20px;
            background: ${type === 'success' ? '#2ed573' : type === 'error' ? '#ff4757' : '#0095f6'};
            color: white;
            padding: 12px 16px;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
            display: flex;
            align-items: center;
            gap: 8px;
            font-size: 14px;
            z-index: 1000;
            transform: translateX(400px);
            transition: transform 0.3s ease;
        `;
        
        document.body.appendChild(notification);
        
        // Show notification
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        // Hide notification
        setTimeout(() => {
            notification.style.transform = 'translateX(400px)';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    }
}

// Additional utility functions
class InstagramUtils {
    static formatTimeAgo(timestamp) {
        const now = new Date();
        const postTime = new Date(timestamp);
        const diffInSeconds = Math.floor((now - postTime) / 1000);
        
        if (diffInSeconds < 60) {
            return 'JUST NOW';
        } else if (diffInSeconds < 3600) {
            const minutes = Math.floor(diffInSeconds / 60);
            return `${minutes} MINUTE${minutes > 1 ? 'S' : ''} AGO`;
        } else if (diffInSeconds < 86400) {
            const hours = Math.floor(diffInSeconds / 3600);
            return `${hours} HOUR${hours > 1 ? 'S' : ''} AGO`;
        } else {
            const days = Math.floor(diffInSeconds / 86400);
            return `${days} DAY${days > 1 ? 'S' : ''} AGO`;
        }
    }

    static generateRandomLikes() {
        return Math.floor(Math.random() * 10000) + 100;
    }

    static generateRandomComments() {
        return Math.floor(Math.random() * 100) + 1;
    }
}

// Initialize the Instagram clone when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new InstagramClone();
    
    // Add some helpful console messages
    console.log('📸 Instagram Clone loaded successfully!');
    console.log('💡 Features:');
    console.log('   - Double tap images to like');
    console.log('   - Click hearts to like/unlike');
    console.log('   - Add comments to posts');
    console.log('   - Follow/unfollow suggested users');
    console.log('   - Click stories to view them');
});

// Export for potential module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { InstagramClone, InstagramUtils };
}

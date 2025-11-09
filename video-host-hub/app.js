// In-memory data storage (simulates database)
// Note: In production, this would connect to a backend API
let videos = [
    {
        id: 1,
        title: "Introduction to Web Development",
        description: "Learn the basics of HTML, CSS, and JavaScript",
        uploadDate: "2025-11-05",
        fileSize: 245,
        duration: 1240,
        thumbnail: "https://images.unsplash.com/photo-1633356022997-5f82fba80c01?w=500&h=300&fit=crop",
        uploader: "Tech Master",
        videoUrl: "demo-video-1.mp4"
    },
    {
        id: 2,
        title: "Python Programming Tutorial",
        description: "Complete Python guide for beginners",
        uploadDate: "2025-11-04",
        fileSize: 312,
        duration: 1856,
        thumbnail: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500&h=300&fit=crop",
        uploader: "Code Academy",
        videoUrl: "demo-video-2.mp4"
    },
    {
        id: 3,
        title: "Machine Learning Fundamentals",
        description: "Understanding ML algorithms and applications",
        uploadDate: "2025-11-03",
        fileSize: 418,
        duration: 2145,
        thumbnail: "https://images.unsplash.com/photo-1516321318423-f06f70d504f0?w=500&h=300&fit=crop",
        uploader: "AI Institute",
        videoUrl: "demo-video-3.mp4"
    },
    {
        id: 4,
        title: "UI/UX Design Principles",
        description: "Creating beautiful user interfaces",
        uploadDate: "2025-11-02",
        fileSize: 189,
        duration: 945,
        thumbnail: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=500&h=300&fit=crop",
        uploader: "Design Studio",
        videoUrl: "demo-video-4.mp4"
    },
    {
        id: 5,
        title: "Cloud Computing with AWS",
        description: "Deploy and scale applications on AWS",
        uploadDate: "2025-11-01",
        fileSize: 567,
        duration: 2340,
        thumbnail: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&h=300&fit=crop",
        uploader: "Cloud Expert",
        videoUrl: "demo-video-5.mp4"
    }
];

// State management
let isAuthenticated = false;
let selectedVideoId = null;
let currentTheme = 'dark';
let selectedFile = null;

// Initialize app
function init() {
    renderVideos();
    updateStats();
}

// Format duration from seconds to MM:SS
function formatDuration(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
}

// Format file size
function formatFileSize(mb) {
    if (mb >= 1000) {
        return `${(mb / 1000).toFixed(1)} GB`;
    }
    return `${mb} MB`;
}

// Format date
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
}

// Render videos in grid
function renderVideos(filteredVideos = null) {
    const videoGrid = document.getElementById('videoGrid');
    const emptyState = document.getElementById('emptyState');
    const videosToRender = filteredVideos !== null ? filteredVideos : videos;

    if (videosToRender.length === 0) {
        videoGrid.innerHTML = '';
        emptyState.classList.remove('hidden');
        return;
    }

    emptyState.classList.add('hidden');
    videoGrid.innerHTML = videosToRender.map(video => `
        <div class="video-card" onclick="openVideoModal(${video.id})">
            <img src="${video.thumbnail}" alt="${video.title}" class="video-thumbnail" loading="lazy">
            <div class="video-info">
                <h3 class="video-title">${video.title}</h3>
                <p class="video-description">${video.description}</p>
                <div class="video-meta">
                    <span>📅 ${formatDate(video.uploadDate)}</span>
                    <span>⏱️ ${formatDuration(video.duration)}</span>
                    <span>💾 ${formatFileSize(video.fileSize)}</span>
                </div>
            </div>
        </div>
    `).join('');
}

// Filter videos based on search
function filterVideos() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const filtered = videos.filter(video => 
        video.title.toLowerCase().includes(searchTerm) ||
        video.description.toLowerCase().includes(searchTerm) ||
        video.uploader.toLowerCase().includes(searchTerm)
    );
    renderVideos(filtered);
}

// Open video modal
function openVideoModal(videoId) {
    const video = videos.find(v => v.id === videoId);
    if (!video) return;

    selectedVideoId = videoId;
    document.getElementById('modalTitle').textContent = video.title;
    document.getElementById('modalDescription').textContent = video.description;
    document.getElementById('modalMeta').innerHTML = `
        <span><strong>Uploader:</strong> ${video.uploader}</span>
        <span><strong>Upload Date:</strong> ${formatDate(video.uploadDate)}</span>
        <span><strong>Duration:</strong> ${formatDuration(video.duration)}</span>
        <span><strong>Size:</strong> ${formatFileSize(video.fileSize)}</span>
    `;
    
    // In production, you would load the actual video here
    document.getElementById('videoPlayer').innerHTML = `
        <p style="text-align: center;">🎬 Video Player<br><br>
        <span style="font-size: 14px; opacity: 0.7;">In production, the video "${video.videoUrl}" would play here</span></p>
    `;

    document.getElementById('videoModal').classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Close modal
function closeModal() {
    document.getElementById('videoModal').classList.remove('active');
    document.body.style.overflow = 'auto';
    selectedVideoId = null;
}

// Download video
function downloadVideo() {
    if (!selectedVideoId) return;
    
    const video = videos.find(v => v.id === selectedVideoId);
    if (!video) return;

    // In production, this would trigger an actual download
    alert(`Downloading: ${video.title}\n\nIn production, this would download the file: ${video.videoUrl}`);
    
    // Simulate download (in production, you'd use Blob or fetch API)
    console.log(`Initiating download for: ${video.videoUrl}`);
}

// Toggle theme
function toggleTheme() {
    currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.body.setAttribute('data-color-scheme', currentTheme);
    document.getElementById('themeIcon').textContent = currentTheme === 'dark' ? '🌙' : '☀️';
}

// Show home section
function showHome() {
    document.getElementById('homeSection').style.display = 'block';
    document.getElementById('adminSection').classList.remove('active');
    renderVideos();
}

// Show admin section
function showAdmin() {
    document.getElementById('homeSection').style.display = 'none';
    document.getElementById('adminSection').classList.add('active');
    
    if (isAuthenticated) {
        document.getElementById('authForm').classList.add('hidden');
        document.getElementById('adminDashboard').classList.remove('hidden');
        renderAdminTable();
        updateStats();
    } else {
        document.getElementById('authForm').classList.remove('hidden');
        document.getElementById('adminDashboard').classList.add('hidden');
    }
}

// Admin login
function login() {
    const password = document.getElementById('adminPassword').value;
    const loginError = document.getElementById('loginError');
    
    // Demo password: "admin123"
    if (password === 'admin123') {
        isAuthenticated = true;
        document.getElementById('authForm').classList.add('hidden');
        document.getElementById('adminDashboard').classList.remove('hidden');
        loginError.classList.add('hidden');
        document.getElementById('adminPassword').value = '';
        document.getElementById('adminLink').textContent = 'Admin 🔓';
        renderAdminTable();
        updateStats();
    } else {
        loginError.classList.remove('hidden');
    }
}

// Handle file selection
function handleFileSelect(event) {
    const file = event.target.files[0];
    if (!file) return;
    
    // Validate file type
    const validTypes = ['video/mp4', 'video/avi', 'video/mov', 'video/webm', 'video/quicktime'];
    if (!validTypes.includes(file.type)) {
        showAlert('Please select a valid video file (MP4, AVI, MOV, WebM)', 'error');
        return;
    }
    
    selectedFile = file;
    document.getElementById('uploadForm').classList.remove('hidden');
    document.getElementById('videoTitle').value = file.name.replace(/\.[^/.]+$/, '');
    document.getElementById('uploadZone').style.display = 'none';
}

// Upload video
function uploadVideo() {
    const title = document.getElementById('videoTitle').value.trim();
    const description = document.getElementById('videoDescription').value.trim();
    
    if (!title) {
        showAlert('Please enter a video title', 'error');
        return;
    }
    
    if (!selectedFile) {
        showAlert('Please select a video file', 'error');
        return;
    }
    
    // Simulate upload with progress
    const progressContainer = document.getElementById('uploadProgress');
    const progressFill = document.getElementById('progressFill');
    const progressText = document.getElementById('progressText');
    
    progressContainer.classList.remove('hidden');
    
    let progress = 0;
    const interval = setInterval(() => {
        progress += 10;
        progressFill.style.width = progress + '%';
        progressText.textContent = `Uploading... ${progress}%`;
        
        if (progress >= 100) {
            clearInterval(interval);
            
            // Add new video to the list
            const newVideo = {
                id: videos.length + 1,
                title: title,
                description: description || 'No description provided',
                uploadDate: new Date().toISOString().split('T')[0],
                fileSize: Math.round(selectedFile.size / (1024 * 1024)), // Convert to MB
                duration: Math.floor(Math.random() * 1000) + 600, // Random duration for demo
                thumbnail: `https://images.unsplash.com/photo-${1500000000000 + Math.floor(Math.random() * 100000000)}?w=500&h=300&fit=crop`,
                uploader: 'Admin',
                videoUrl: selectedFile.name
            };
            
            videos.unshift(newVideo);
            
            setTimeout(() => {
                showAlert('Video uploaded successfully!', 'success');
                cancelUpload();
                renderAdminTable();
                updateStats();
                progressContainer.classList.add('hidden');
            }, 500);
        }
    }, 200);
}

// Cancel upload
function cancelUpload() {
    selectedFile = null;
    document.getElementById('fileInput').value = '';
    document.getElementById('uploadForm').classList.add('hidden');
    document.getElementById('uploadZone').style.display = 'block';
    document.getElementById('videoTitle').value = '';
    document.getElementById('videoDescription').value = '';
    document.getElementById('progressFill').style.width = '0%';
}

// Show alert message
function showAlert(message, type) {
    const alertDiv = document.getElementById('uploadAlert');
    alertDiv.className = `alert alert-${type}`;
    alertDiv.textContent = message;
    alertDiv.classList.remove('hidden');
    
    setTimeout(() => {
        alertDiv.classList.add('hidden');
    }, 5000);
}

// Render admin table
function renderAdminTable() {
    const tableBody = document.getElementById('adminTableBody');
    
    if (videos.length === 0) {
        tableBody.innerHTML = `
            <tr>
                <td colspan="5" style="text-align: center; color: var(--color-text-secondary); padding: var(--space-32);">
                    No videos uploaded yet
                </td>
            </tr>
        `;
        return;
    }
    
    tableBody.innerHTML = videos.map(video => `
        <tr>
            <td><strong>${video.title}</strong></td>
            <td>${formatDate(video.uploadDate)}</td>
            <td>${formatFileSize(video.fileSize)}</td>
            <td>${formatDuration(video.duration)}</td>
            <td>
                <button class="btn btn-danger btn-sm" onclick="deleteVideo(${video.id})">
                    🗑️ Delete
                </button>
            </td>
        </tr>
    `).join('');
}

// Delete video
function deleteVideo(videoId) {
    if (!confirm('Are you sure you want to delete this video?')) return;
    
    videos = videos.filter(v => v.id !== videoId);
    renderAdminTable();
    updateStats();
    showAlert('Video deleted successfully', 'success');
}

// Update statistics
function updateStats() {
    const totalVideos = videos.length;
    const totalStorage = videos.reduce((sum, video) => sum + video.fileSize, 0);
    
    document.getElementById('totalVideos').textContent = totalVideos;
    document.getElementById('totalStorage').textContent = formatFileSize(totalStorage);
}

// Close modal on ESC key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeModal();
    }
});

// Close modal when clicking outside
document.getElementById('videoModal').addEventListener('click', (e) => {
    if (e.target.id === 'videoModal') {
        closeModal();
    }
});

// Drag and drop functionality
const uploadZone = document.getElementById('uploadZone');

if (uploadZone) {
    uploadZone.addEventListener('dragover', (e) => {
        e.preventDefault();
        uploadZone.classList.add('drag-over');
    });

    uploadZone.addEventListener('dragleave', () => {
        uploadZone.classList.remove('drag-over');
    });

    uploadZone.addEventListener('drop', (e) => {
        e.preventDefault();
        uploadZone.classList.remove('drag-over');
        
        const files = e.dataTransfer.files;
        if (files.length > 0) {
            const file = files[0];
            const validTypes = ['video/mp4', 'video/avi', 'video/mov', 'video/webm', 'video/quicktime'];
            
            if (validTypes.includes(file.type)) {
                selectedFile = file;
                document.getElementById('uploadForm').classList.remove('hidden');
                document.getElementById('videoTitle').value = file.name.replace(/\.[^/.]+$/, '');
                uploadZone.style.display = 'none';
            } else {
                showAlert('Please select a valid video file (MP4, AVI, MOV, WebM)', 'error');
            }
        }
    });
}

// Initialize app on page load
init();

/* 
 * BACKEND INTEGRATION NOTES:
 * 
 * To connect this application to a real backend:
 * 
 * 1. VIDEO UPLOAD:
 *    - Replace the uploadVideo() function to use FormData and fetch API
 *    - Send video file, title, and description to your backend endpoint
 *    - Example:
 *      const formData = new FormData();
 *      formData.append('video', selectedFile);
 *      formData.append('title', title);
 *      formData.append('description', description);
 *      
 *      fetch('/api/videos/upload', {
 *        method: 'POST',
 *        body: formData
 *      })
 * 
 * 2. VIDEO LISTING:
 *    - Replace the videos array with API calls to fetch videos
 *    - Example:
 *      fetch('/api/videos')
 *        .then(res => res.json())
 *        .then(data => { videos = data; renderVideos(); })
 * 
 * 3. VIDEO DELETION:
 *    - Add API call in deleteVideo() function
 *    - Example:
 *      fetch(`/api/videos/${videoId}`, { method: 'DELETE' })
 * 
 * 4. VIDEO DOWNLOAD:
 *    - Update downloadVideo() to fetch actual video file
 *    - Example:
 *      fetch(`/api/videos/${videoId}/download`)
 *        .then(res => res.blob())
 *        .then(blob => {
 *          const url = URL.createObjectURL(blob);
 *          const a = document.createElement('a');
 *          a.href = url;
 *          a.download = video.title + '.mp4';
 *          a.click();
 *        })
 * 
 * 5. AUTHENTICATION:
 *    - Replace the simple password check with proper authentication
 *    - Use JWT tokens or session-based authentication
 *    - Example:
 *      fetch('/api/auth/login', {
 *        method: 'POST',
 *        headers: { 'Content-Type': 'application/json' },
 *        body: JSON.stringify({ password })
 *      })
 * 
 * 6. VIDEO PLAYER:
 *    - Replace the placeholder with actual video element
 *    - Example:
 *      document.getElementById('videoPlayer').innerHTML = `
 *        <video controls width="100%" height="100%">
 *          <source src="/api/videos/${videoId}/stream" type="video/mp4">
 *        </video>
 *      `;
 * 
 * 7. STORAGE:
 *    - Use a proper database (MongoDB, PostgreSQL, etc.) instead of in-memory array
 *    - Store video files in cloud storage (AWS S3, Cloudinary, etc.)
 * 
 * 8. SECURITY:
 *    - Implement proper authentication and authorization
 *    - Add CSRF protection
 *    - Validate file types and sizes on the backend
 *    - Sanitize user inputs
 *    - Use HTTPS in production
 */
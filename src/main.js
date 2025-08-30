import './style.css'

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
  // Setup interactive elements
  setupInteractiveElements();
  
  // Add smooth animations
  addAnimations();
  
  // Setup responsive behavior
  setupResponsiveBehavior();
});

function setupInteractiveElements() {
  // Continue button functionality
  const continueBtn = document.querySelector('.continue-btn');
  if (continueBtn) {
    continueBtn.addEventListener('click', function() {
      // Add click animation
      this.style.transform = 'scale(0.95)';
      setTimeout(() => {
        this.style.transform = 'scale(1)';
      }, 150);
      
      // Show alert (in real implementation, this would redirect or show a form)
      showApplicationForm();
    });
  }

  // Action buttons (Like, Comment, Share)
  const actionButtons = document.querySelectorAll('.action-btn');
  actionButtons.forEach(btn => {
    btn.addEventListener('click', function() {
      // Add visual feedback
      this.style.backgroundColor = '#e4e6ea';
      setTimeout(() => {
        this.style.backgroundColor = '';
      }, 200);
      
      if (this.classList.contains('like-btn')) {
        handleLike(this);
      } else if (this.classList.contains('comment-btn')) {
        handleComment();
      } else if (this.classList.contains('share-btn')) {
        handleShare();
      }
    });
  });

  // Comment actions
  const commentActions = document.querySelectorAll('.comment-action');
  commentActions.forEach(action => {
    action.addEventListener('click', function() {
      if (this.textContent === 'Like') {
        this.style.color = '#1877f2';
        this.textContent = 'Liked';
        setTimeout(() => {
          this.style.color = '#65676b';
          this.textContent = 'Like';
        }, 2000);
      }
    });
  });
}

function handleLike(button) {
  const span = button.querySelector('span');
  const isLiked = button.dataset.liked === 'true';
  
  if (!isLiked) {
    span.textContent = '👍';
    button.style.color = '#1877f2';
    button.dataset.liked = 'true';
    
    // Update reaction count
    const reactionCount = document.querySelector('.reaction-count');
    if (reactionCount) {
      let count = parseInt(reactionCount.textContent.replace('K', ''));
      count += 0.1;
      reactionCount.textContent = count.toFixed(1) + 'K';
    }
  } else {
    span.textContent = '👍';
    button.style.color = '#65676b';
    button.dataset.liked = 'false';
  }
}

function handleComment() {
  // Scroll to comments section
  const commentsSection = document.querySelector('.comments-section');
  if (commentsSection) {
    commentsSection.scrollIntoView({ behavior: 'smooth' });
  }
}

function handleShare() {
  // Show share options (simplified)
  alert('Share functionality would open social media sharing options');
}

function showApplicationForm() {
  // Create modal overlay
  const modal = document.createElement('div');
  modal.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.8);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 1000;
  `;
  
  // Create modal content
  const modalContent = document.createElement('div');
  modalContent.style.cssText = `
    background: white;
    padding: 30px;
    border-radius: 12px;
    max-width: 400px;
    width: 90%;
    text-align: center;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
  `;
  
  modalContent.innerHTML = `
    <h2 style="color: #1c1e21; margin-bottom: 20px;">Free Laptop Application</h2>
    <p style="color: #65676b; margin-bottom: 20px;">Enter your details to apply for the government free laptop program.</p>
    <form id="laptopForm" style="text-align: left;">
      <input type="text" placeholder="Full Name" required style="width: 100%; padding: 12px; margin-bottom: 15px; border: 1px solid #ddd; border-radius: 6px; font-size: 14px;">
      <input type="email" placeholder="Email Address" required style="width: 100%; padding: 12px; margin-bottom: 15px; border: 1px solid #ddd; border-radius: 6px; font-size: 14px;">
      <input type="tel" placeholder="Phone Number" required style="width: 100%; padding: 12px; margin-bottom: 15px; border: 1px solid #ddd; border-radius: 6px; font-size: 14px;">
      <select required style="width: 100%; padding: 12px; margin-bottom: 15px; border: 1px solid #ddd; border-radius: 6px; font-size: 14px;">
        <option value="">Select Education Level</option>
        <option value="high-school">High School</option>
        <option value="undergraduate">Undergraduate</option>
        <option value="graduate">Graduate</option>
        <option value="postgraduate">Postgraduate</option>
      </select>
      <div style="text-align: center; margin-top: 20px;">
        <button type="submit" style="background: #4267b2; color: white; border: none; padding: 12px 30px; border-radius: 6px; font-size: 16px; font-weight: 600; cursor: pointer; margin-right: 10px;">Submit Application</button>
        <button type="button" id="closeModal" style="background: #e4e6ea; color: #1c1e21; border: none; padding: 12px 30px; border-radius: 6px; font-size: 16px; font-weight: 600; cursor: pointer;">Cancel</button>
      </div>
    </form>
  `;
  
  modal.appendChild(modalContent);
  document.body.appendChild(modal);
  
  // Handle form submission
  document.getElementById('laptopForm').addEventListener('submit', function(e) {
    e.preventDefault();
    document.body.removeChild(modal);
    showQualificationPage();
  });
  
  // Handle modal close
  document.getElementById('closeModal').addEventListener('click', function() {
    document.body.removeChild(modal);
  });
  
  // Close on overlay click
  modal.addEventListener('click', function(e) {
    if (e.target === modal) {
      document.body.removeChild(modal);
    }
  });
}

function showQualificationPage() {
  // Create qualification modal overlay
  const modal = document.createElement('div');
  modal.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.9);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 1000;
  `;
  
  // Create modal content
  const modalContent = document.createElement('div');
  modalContent.style.cssText = `
    background: white;
    padding: 40px;
    border-radius: 12px;
    max-width: 500px;
    width: 90%;
    text-align: center;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
    position: relative;
  `;
  
  modalContent.innerHTML = `
    <div style="width: 80px; height: 80px; background: #4CAF50; border-radius: 50%; margin: 0 auto 20px; display: flex; align-items: center; justify-content: center;">
      <div style="color: white; font-size: 36px; font-weight: bold;">✓</div>
    </div>
    
    <p style="font-size: 18px; color: #333; margin-bottom: 10px;">
      Hello <span style="color: #4CAF50; font-weight: bold;">sunny</span>,
    </p>
    
    <p style="font-size: 16px; color: #333; margin-bottom: 20px; line-height: 1.5;">
      After verification, You have been qualified to get <span style="color: #4CAF50; font-weight: bold;">FREE Laptop</span>. How to proceed:
    </p>
    
    <div style="text-align: left; margin: 20px 0; padding: 0 20px;">
      <p style="margin: 10px 0; color: #333;">1. Share it with 5 groups or 15 friends on WhatsApp (Click on the "SHARE" icon below).</p>
      <p style="margin: 10px 0; color: #333;">2. will be redirected automatically to the Department for Education page after the GREEN verification bar is filled.</p>
      <p style="margin: 10px 0; color: #333;">3. You will receive a confirmation by SMS in 15 minutes.</p>
    </div>
    
    <button id="shareWhatsApp" style="
      background: #25D366;
      color: white;
      border: none;
      padding: 15px 40px;
      border-radius: 8px;
      font-size: 18px;
      font-weight: bold;
      cursor: pointer;
      margin: 20px 0;
      width: 100%;
      transition: background 0.3s ease;
    ">SHARE</button>
    
    <div style="margin: 20px 0;">
      <p style="color: #f44336; font-weight: bold; margin-bottom: 10px;">Share until the green bar fill 100%</p>
      <div style="
        width: 100%;
        height: 40px;
        border: 2px solid #4CAF50;
        border-radius: 8px;
        display: flex;
        overflow: hidden;
        background: white;
      ">
        <div id="progressBar" style="
          width: 0%;
          background: #4CAF50;
          transition: width 2s ease;
          display: flex;
          align-items: center;
          justify-content: flex-end;
          padding-right: 10px;
        "></div>
        <div style="
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #333;
          font-weight: bold;
        ">
          <span id="progressText">⏳ 0%</span>
        </div>
      </div>
    </div>
  `;
  
  modal.appendChild(modalContent);
  document.body.appendChild(modal);
  
  let shareCount = 0;
  const maxShares = 5;
  
  // Handle WhatsApp share button
  document.getElementById('shareWhatsApp').addEventListener('click', function() {
    shareCount++;
    const progress = (shareCount / maxShares) * 100;
    
    // Update progress bar
    const progressBar = document.getElementById('progressBar');
    const progressText = document.getElementById('progressText');
    
    progressBar.style.width = progress + '%';
    progressText.textContent = Math.round(progress) + '%';
    
    if (progress >= 100) {
      progressText.textContent = '✓ 100%';
      progressText.style.color = '#4CAF50';
      
      setTimeout(() => {
        alert('Verification Complete! Redirecting to Department for Education...');
        // In real implementation, this would redirect to the actual page
        window.open('https://www.education.gov.in/', '_blank');
        document.body.removeChild(modal);
      }, 1000);
    }
    
    // Generate WhatsApp message
    const message = encodeURIComponent(`🎓 FREE Government Laptop Program! 

I just qualified for a FREE laptop from the government education department! 

You can also apply here: ${window.location.href}

✅ Limited time offer
✅ For students and professionals
✅ 100% FREE - No hidden costs

Apply now before spots run out!`);
    
    // Open WhatsApp with the message
    const whatsappUrl = `https://wa.me/?text=${message}`;
    window.open(whatsappUrl, '_blank');
    
    // Add visual feedback
    this.style.background = '#128C7E';
    this.textContent = `SHARED ${shareCount}/${maxShares}`;
    
    setTimeout(() => {
      this.style.background = '#25D366';
      if (shareCount < maxShares) {
        this.textContent = 'SHARE AGAIN';
      } else {
        this.textContent = 'COMPLETED!';
        this.disabled = true;
        this.style.opacity = '0.5';
      }
    }, 1500);
  });
  
  // Close on overlay click (disabled to encourage sharing)
  // modal.addEventListener('click', function(e) {
  //   if (e.target === modal) {
  //     document.body.removeChild(modal);
  //   }
  // });
}

function addAnimations() {
  // Add fade-in animation for comments
  const comments = document.querySelectorAll('.comment');
  comments.forEach((comment, index) => {
    comment.style.opacity = '0';
    comment.style.transform = 'translateY(20px)';
    
    setTimeout(() => {
      comment.style.transition = 'all 0.5s ease';
      comment.style.opacity = '1';
      comment.style.transform = 'translateY(0)';
    }, 500 + (index * 200));
  });
  
  // Add hover effect for images
  const images = document.querySelectorAll('img');
  images.forEach(img => {
    img.addEventListener('mouseenter', function() {
      this.style.transition = 'transform 0.3s ease';
      this.style.transform = 'scale(1.05)';
    });
    
    img.addEventListener('mouseleave', function() {
      this.style.transform = 'scale(1)';
    });
  });
}

function setupResponsiveBehavior() {
  // Handle window resize
  window.addEventListener('resize', function() {
    // Adjust layout for different screen sizes
    adjustLayoutForScreenSize();
  });
  
  // Initial layout adjustment
  adjustLayoutForScreenSize();
}

function adjustLayoutForScreenSize() {
  const container = document.querySelector('#app');
  const screenWidth = window.innerWidth;
  
  if (screenWidth <= 480) {
    // Mobile adjustments
    container.style.margin = '0';
    container.style.borderRadius = '0';
  } else {
    // Desktop adjustments
    container.style.margin = '0 auto';
    container.style.borderRadius = '8px';
  }
}

// Add smooth scroll behavior
document.documentElement.style.scrollBehavior = 'smooth';

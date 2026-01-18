// // Popup functionality for the website

// // Popup types
// const popups = {
//     welcome: {
//         title: 'Welcome to TechSolutions Inc.',
//         content: 'Thank you for visiting our website! This is our INF 313 Final Project showcasing a complete information system with all required features.'
//     },
//     notification: {
//         title: 'System Notification',
//         content: 'Our database system is now active. You can manage company information and products through the login system.'
//     },
//     confirmation: {
//         title: 'Confirmation Required',
//         content: 'Are you sure you want to perform this action? This operation cannot be undone.'
//     }
// };

// // Show specific popup
// function showPopup(popupType) {
//     const popup = popups[popupType];
//     if (!popup) return;

//     // Create popup overlay
//     const overlay = document.createElement('div');
//     overlay.className = 'popup-overlay';
//     overlay.id = 'popup-overlay';

//     // Create popup content
//     overlay.innerHTML = `
//         <div class="popup-content">
//             <button class="popup-close">&times;</button>
//             <h3>${popup.title}</h3>
//             <p>${popup.content}</p>
//             <div class="popup-buttons">
//                 ${popupType === 'confirmation' ? 
//                     '<button class="btn confirm-btn">Confirm</button>' + 
//                     '<button class="btn cancel-btn" style="background: #f44336; margin-left: 10px;">Cancel</button>' : 
//                     '<button class="btn close-popup-btn">OK</button>'
//                 }
//             </div>
//         </div>
//     `;

//     document.body.appendChild(overlay);
//     overlay.style.display = 'flex';

//     // Add event listeners
//     const closeBtn = overlay.querySelector('.popup-close');
//     const closePopupBtn = overlay.querySelector('.close-popup-btn');
//     const confirmBtn = overlay.querySelector('.confirm-btn');
//     const cancelBtn = overlay.querySelector('.cancel-btn');

//     function closePopup() {
//         overlay.style.animation = 'popupSlide 0.3s ease reverse';
//         setTimeout(() => {
//             document.body.removeChild(overlay);
//         }, 300);
//     }

//     if (closeBtn) closeBtn.addEventListener('click', closePopup);
//     if (closePopupBtn) closePopupBtn.addEventListener('click', closePopup);
//     if (confirmBtn) confirmBtn.addEventListener('click', function() {
//         showMessage('Action confirmed successfully!', 'success');
//         closePopup();
//     });
//     if (cancelBtn) cancelBtn.addEventListener('click', closePopup);

//     // Close when clicking outside popup
//     overlay.addEventListener('click', function(e) {
//         if (e.target === overlay) {
//             closePopup();
//         }
//     });
// }

// // Auto-show popups on specific pages
// document.addEventListener('DOMContentLoaded', function() {
//     // Show welcome popup on homepage
//     if (window.location.pathname.includes('index.html') || window.location.pathname === '/') {
//         setTimeout(() => {
//             showPopup('welcome');
//         }, 1500);
//     }

//     // Show notification popup on about page
//     if (window.location.pathname.includes('about.html')) {
//         setTimeout(() => {
//             showPopup('notification');
//         }, 2000);
//     }

//     // Add popup trigger buttons
//     addPopupTriggers();
// });

// // Add popup trigger buttons to the page
// function addPopupTriggers() {
//     // Create demo popup buttons
//     const popupDemoDiv = document.createElement('div');
//     popupDemoDiv.className = 'popup-demo';
//     popupDemoDiv.style.cssText = `
//         position: fixed;
//         bottom: 20px;
//         right: 20px;
//         z-index: 1000;
//         display: flex;
//         flex-direction: column;
//         gap: 10px;
//     `;

//     const popupButtons = [
//         { text: 'Show Welcome Popup', type: 'welcome' },
//         { text: 'Show Notification', type: 'notification' },
//         { text: 'Show Confirmation', type: 'confirmation' }
//     ];

//     popupButtons.forEach(button => {
//         const btn = document.createElement('button');
//         btn.className = 'btn';
//         btn.textContent = button.text;
//         btn.style.cssText = `
//             background: #FF9800;
//             padding: 10px 15px;
//             font-size: 0.9rem;
//         `;
//         btn.addEventListener('click', () => showPopup(button.type));
//         popupDemoDiv.appendChild(btn);
//     });

//     // Add heading
//     const heading = document.createElement('h4');
//     heading.textContent = 'Popup Demos';
//     heading.style.cssText = `
//         color: #1a237e;
//         margin-bottom: 10px;
//         font-size: 1rem;
//     `;
//     popupDemoDiv.insertBefore(heading, popupDemoDiv.firstChild);

//     document.body.appendChild(popupDemoDiv);
// }
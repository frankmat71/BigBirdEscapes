export default `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Big Bird Escapades - Bird Watching Adventures</title>
  <base href="/BigBirdEscapes/">
  <meta name="viewport" content="width=device-width, initial-scale=1">
   <script src="https://cdn.tailwindcss.com"></script>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <style>
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;600;700&display=swap');
        
        body {
            font-family: 'Poppins', sans-serif;
            background-color: #f8f9fa;
        }
        
        .hero-gradient {
            background: linear-gradient(135deg, #ada38c 0%, #a59779 50%, #ada38c 100%);
        }
        
        .bird-card:hover {
            transform: translateY(-5px);
            box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
        }
        
        .bird-card {
            transition: all 0.3s ease;
        }
        
        .observation-spot {
            position: relative;
            overflow: hidden;
        }
        
        .observation-spot::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0, 0, 0, 0.3);
            z-index: 1;
        }
        
        .observation-spot-content {
            position: relative;
            z-index: 2;
        }
        
        .nav-link:hover {
            color: #a5c453;
        }
        
        .animated-bird {
            animation: fly 15s linear infinite;
        }
        
        @keyframes fly {
            0% {
                transform: translateX(-100px) rotate(0deg);
            }
            100% {
                transform: translateX(calc(100vw + 100px)) rotate(360deg);
            }
        }
    </style>
<link rel="stylesheet" href="styles-5INURTSO.css"></head>
<body><script type="text/javascript" id="ng-event-dispatch-contract">(()=>{function p(t,n,r,o,e,i,f,m){return{eventType:t,event:n,targetElement:r,eic:o,timeStamp:e,eia:i,eirp:f,eiack:m}}function u(t){let n=[],r=e=>{n.push(e)};return{c:t,q:n,et:[],etc:[],d:r,h:e=>{r(p(e.type,e,e.target,t,Date.now()))}}}function s(t,n,r){for(let o=0;o<n.length;o++){let e=n[o];(r?t.etc:t.et).push(e),t.c.addEventListener(e,t.h,r)}}function c(t,n,r,o,e=window){let i=u(t);e._ejsas||(e._ejsas={}),e._ejsas[n]=i,s(i,r),s(i,o,!0)}window.__jsaction_bootstrap=c;})();
</script>
    <app-root></app-root>
<script src="polyfills-B6TNHZQ6.js" type="module"></script><script src="main-AAML3KNL.js" type="module"></script></body>
</html>
  



    <!-- Footer -->
    <footer class="bg-gray-900 text-white pt-16 pb-8">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                <div>
                    <div class="flex items-center mb-6">
                        <i class="fas fa-dove text-teal-500 text-2xl mr-2"></i>
                        <span class="text-xl font-bold">Big Bird Escapades</span>
                    </div>
                    <p class="text-gray-400 mb-6">Connecting bird enthusiasts worldwide to explore, learn, and conserve our feathered friends and their habitats.</p>
                    <div class="flex space-x-4">
                        <a href="#" class="text-gray-400 hover:text-teal-500 transition duration-300">
                            <i class="fab fa-facebook-f"></i>
                        </a>
                        <a href="#" class="text-gray-400 hover:text-teal-500 transition duration-300">
                            <i class="fab fa-twitter"></i>
                        </a>
                        <a href="#" class="text-gray-400 hover:text-teal-500 transition duration-300">
                            <i class="fab fa-instagram"></i>
                        </a>
                        <a href="#" class="text-gray-400 hover:text-teal-500 transition duration-300">
                            <i class="fab fa-youtube"></i>
                        </a>
                    </div>
                </div>
                
                <div>
                    <h3 class="text-lg font-semibold mb-6">Quick Links</h3>
                    <ul class="space-y-3">
                        <li><a href="#" class="text-gray-400 hover:text-teal-500 transition duration-300">Home</a></li>
                        <li><a href="#species" class="text-gray-400 hover:text-teal-500 transition duration-300">Bird Species</a></li>
                        <li><a href="#locations" class="text-gray-400 hover:text-teal-500 transition duration-300">Observation Spots</a></li>
                        <li><a href="#blog" class="text-gray-400 hover:text-teal-500 transition duration-300">Blog</a></li>
                        <li><a href="#contact" class="text-gray-400 hover:text-teal-500 transition duration-300">Contact</a></li>
                    </ul>
                </div>
                
                <div>
                    <h3 class="text-lg font-semibold mb-6">Resources</h3>
                    <ul class="space-y-3">
                        <li><a href="#" class="text-gray-400 hover:text-teal-500 transition duration-300">Bird Identification Guide</a></li>
                        <li><a href="#" class="text-gray-400 hover:text-teal-500 transition duration-300">Birding Equipment</a></li>
                        <li><a href="#" class="text-gray-400 hover:text-teal-500 transition duration-300">Conservation Efforts</a></li>
                        <li><a href="#" class="text-gray-400 hover:text-teal-500 transition duration-300">Photography Tips</a></li>
                        <li><a href="#" class="text-gray-400 hover:text-teal-500 transition duration-300">Events Calendar</a></li>
                    </ul>
                </div>
                
                <div>
                    <h3 class="text-lg font-semibold mb-6">Newsletter</h3>
                    <p class="text-gray-400 mb-4">Subscribe to get updates on bird sightings and conservation news.</p>
                    <form class="flex">
                        <input type="email" placeholder="Your email" class="px-4 py-2 rounded-l-lg focus:outline-none text-gray-800 w-full">
                        <button class="bg-teal-600 hover:bg-teal-700 px-4 py-2 rounded-r-lg transition duration-300">
                            <i class="fas fa-paper-plane"></i>
                        </button>
                    </form>
                </div>
            </div>
            
            <div class="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
                <p class="text-gray-400 text-sm mb-4 md:mb-0">© 2025 Big Bird Escapades. All rights reserved.</p>
                <div class="flex space-x-6">
                    <a href="#" class="text-gray-400 hover:text-teal-500 text-sm transition duration-300">Privacy Policy</a>
                    <a href="#" class="text-gray-400 hover:text-teal-500 text-sm transition duration-300">Terms of Service</a>
                    <a href="#" class="text-gray-400 hover:text-teal-500 text-sm transition duration-300">Cookie Policy</a>
                </div>
            </div>
        </div>
    </footer>

    <script>
        // Mobile menu toggle
        document.getElementById('mobile-menu-button').addEventListener('click', function() {
            const menu = document.getElementById('mobile-menu');
            menu.classList.toggle('hidden');
        });

        // Smooth scrolling for anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                
                const targetId = this.getAttribute('href');
                if (targetId === '#') return;
                
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    targetElement.scrollIntoView({
                        behavior: 'smooth'
                    });
                    
                    // Close mobile menu if open
                    const mobileMenu = document.getElementById('mobile-menu');
                    if (!mobileMenu.classList.contains('hidden')) {
                        mobileMenu.classList.add('hidden');
                    }
                }
            });
        });

        // Form submission handling (example)
        document.querySelectorAll('form').forEach(form => {
            form.addEventListener('submit', function(e) {
                e.preventDefault();
                // Here you would typically handle form submission with AJAX
                alert('Thank you for your message! We will get back to you soon.');
                this.reset();
            });
        });
    </script>
`;
/**
 * Pakistan Engineering Institute (PEI) - Main Script
 * Handles animations, counters, verification, and Admin CRUD operations using localStorage.
 */

document.addEventListener('DOMContentLoaded', () => {

    // --- 0. CENTRAL DATA & COURSE LIST ---
    const INITIAL_STUDENT_RECORDS = [
        {
            id: 'PEI-CIV-2021-6352',
            name: 'KALEEM ULLAH',
            fatherName: 'SHAHID ULLAH',
            cnic: '42101-1234567-8',
            course: 'Diploma in Civil Engineering',
            duration: '3 Years',
            passingYear: '2021',
            grade: 'A+',
            photoUrl: 'https://image2url.com/images/1765793566360-9ca6a453-8c15-4798-a930-6a2f700e6dd9.jpeg',
            certificateUrl: 'certificate_civil_mockup_placeholder.jpg',
            qrCodeUrl: 'qr_fahad_placeholder.png',
            verified: true
        },
        {
            id: 'PEI-ELE-2023-1098',
            name: 'SANA MAZHAR',
            fatherName: 'MAZHAR HUSSAIN',
            cnic: '35202-9876543-2',
            course: 'Diploma in Electrical Engineering',
            duration: '2 Years',
            passingYear: '2023',
            grade: 'B',
            photoUrl: 'student_sana_photo_placeholder.jpg',
            certificateUrl: 'certificate_electrical_mockup_placeholder.jpg',
            qrCodeUrl: 'qr_sana_placeholder.png',
            verified: true
        },
        {
            id: 'PEI-HSE-2024-8001',
            name: 'AYESHA BATOOL',
            fatherName: 'GHULAM SARWAR',
            cnic: '11101-0000000-0',
            course: 'Diploma in Safety Engineering (HSE)',
            duration: '1 Year',
            passingYear: '2024',
            grade: 'A',
            photoUrl: 'student_ayesha_photo_placeholder.jpg',
            certificateUrl: 'certificate_safety_mockup_placeholder.jpg',
            qrCodeUrl: 'qr_ayesha_placeholder.png',
            verified: true
        }
    ];

    const COURSE_OPTIONS = [
        "Diploma in Civil Engineering",
        "Diploma in Electrical Engineering",
        "Diploma in Mechanical Engineering",
        "Diploma in Safety Engineering (HSE)",
        "HVAC Technology",
        "Auto & Diesel Technology",
        "Welding Technology",
        "Solar Technician",
        "Industrial Electrician",
        "IT & Computer Engineering"
    ];

    // Initialize or load the data from localStorage
    let peiRecords = JSON.parse(localStorage.getItem('peiRecords'));
    if (!peiRecords || peiRecords.length === 0) {
        localStorage.setItem('peiRecords', JSON.stringify(INITIAL_STUDENT_RECORDS));
        peiRecords = INITIAL_STUDENT_RECORDS;
    }

    // --- 1. ANIMATED COUNTERS LOGIC (Unchanged) ---
    const counters = document.querySelectorAll('.counter');
    const counterSection = document.querySelector('.counters-section');
    let hasCounted = false;

    const startCounter = (counter) => {
        const target = +counter.getAttribute('data-target');
        const increment = target / 200;

        const updateCounter = () => {
            let current = +counter.innerText;
            if (current < target) {
                counter.innerText = Math.ceil(current + increment);
                setTimeout(updateCounter, 5);
            } else {
                counter.innerText = target.toLocaleString('en-US') + (target >= 50000 ? '+' : '');
            }
        };
        updateCounter();
    };

    const handleScroll = () => {
        if (counterSection) {
            const rect = counterSection.getBoundingClientRect();
            if (rect.top < window.innerHeight && rect.bottom >= 0 && !hasCounted) {
                counters.forEach(startCounter);
                hasCounted = true;
            }
        }
    };

    if (counterSection) {
        window.addEventListener('scroll', handleScroll);
        handleScroll();
    }


    // --- 2. VERIFICATION SYSTEM LOGIC (For verification.html) ---
    if (document.getElementById('verificationForm')) {
        const verificationForm = document.getElementById('verificationForm');

        verificationForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const certificateNumber = document.getElementById('certNumber').value.trim().toUpperCase();
            const studentName = document.getElementById('studentName').value.trim().toUpperCase();

            const records = JSON.parse(localStorage.getItem('peiRecords')) || [];

            const result = records.find(record =>
                record.id === certificateNumber &&
                record.name === studentName
            );

            if (result) {
                sessionStorage.setItem('verificationResult', JSON.stringify(result));
                sessionStorage.setItem('isVerified', 'true');
            } else {
                sessionStorage.setItem('isVerified', 'false');
            }

            // Open Result Page in New Tab (Core Requirement)
            window.open('result.html', '_blank');
        });
    }

    // --- 3. VERIFICATION RESULT LOGIC (For result.html) ---
    if (document.getElementById('verificationResultPage')) {
        const isVerified = sessionStorage.getItem('isVerified');
        const resultContainer = document.getElementById('resultContainer');

        if (isVerified === 'true') {
            const record = JSON.parse(sessionStorage.getItem('verificationResult'));
            
            resultContainer.innerHTML = `
                <div class="result-header verified animated-slide-down">
                    <i class="fas fa-check-circle"></i>
                    <h2>VERIFIED DIPLOMA RECORD</h2>
                    <span class="badge verified-badge">VERIFIED</span>
                </div>
                <div class="student-profile animated-slide-left">
                    <img src="${record.photoUrl}" alt="Student Photo" class="student-photo">
                    <div class="details-card">
                        <p><strong>Student Name:</strong> ${record.name}</p>
                        <p><strong>Father Name:</strong> ${record.fatherName}</p>
                        <p><strong>CNIC/Passport:</strong> ${record.cnic}</p>
                        <p><strong>Course Name:</strong> ${record.course}</p>
                        <p><strong>Enrollment Number:</strong> ${record.id}</p>
                        <p><strong>Passing Year:</strong> ${record.passingYear}</p>
                        <p><strong>Grade:</strong> ${record.grade}</p>
                    </div>
                </div>
                <div class="certificate-preview animated-slide-up">
                    <h4>Certificate Preview & QR Code</h4>
                    <div class="preview-grid">
                        <img src="${record.certificateUrl}" alt="Certificate Mockup" class="cert-mockup">
                        <div class="qr-download">
                            <img src="${record.qrCodeUrl}" alt="QR Code" class="qr-code">
                            <p class="qr-note">Scan to verify authenticity.</p>
                            <a href="${record.certificateUrl}" target="_blank" download="${record.id}_Certificate.jpg" class="btn btn-primary-outline download-btn"><i class="fas fa-download"></i> Download Certificate</a>
                        </div>
                    </div>
                </div>
            `;
        } else {
            resultContainer.innerHTML = `
                <div class="result-header not-found animated-slide-down">
                    <i class="fas fa-times-circle"></i>
                    <h2>RECORD NOT FOUND</h2>
                    <span class="badge not-found-badge">INVALID</span>
                </div>
                <div class="warning-message animated-zoom-in">
                    <p><strong>Red Warning:</strong> No Record Found matching the entered details. Please check the Registration/Certificate Number and Student Name for accuracy.</p>
                    <p class="contact-prompt">If you believe this is an error, please contact the PEI Administration Office immediately via <a href="mailto:verification@pei.edu.pk">verification@pei.edu.pk</a>.</p>
                </div>
            `;
        }
        sessionStorage.removeItem('isVerified');
        sessionStorage.removeItem('verificationResult');
    }

    // --- 4. ADMIN PORTAL LOGIC (Login Handler) ---
    if (document.getElementById('adminLoginForm')) {
        const loginForm = document.getElementById('adminLoginForm');
        
        // YOUR CUSTOM CREDENTIALS
        const ADMIN_USER = 'warsak';
        const ADMIN_PASS = 'warsakkhan@9W';

        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const username = document.getElementById('adminUsername').value;
            const password = document.getElementById('adminPassword').value;
            const message = document.getElementById('loginMessage');

            if (username === ADMIN_USER && password === ADMIN_PASS) {
                localStorage.setItem('adminLoggedIn', 'true');
                window.location.href = 'admin_dashboard.html'; // Redirect to dashboard
            } else {
                message.textContent = 'Invalid Username or Password.';
                message.style.color = 'red';
            }
        });
    }

    // --- 5. ADMIN DASHBOARD CRUD LOGIC (For admin_dashboard.html) ---
    if (document.getElementById('adminDashboard')) {
        // Security Check
        if (localStorage.getItem('adminLoggedIn') !== 'true') {
            window.location.href = 'admin.html';
            return;
        }

        const logoutBtn = document.getElementById('adminLogout');
        const studentListContainer = document.getElementById('studentList');
        const addStudentForm = document.getElementById('addStudentForm');
        const courseSelectAdmin = document.getElementById('course_admin');

        // Populate the Course Dropdown
        const populateCourseDropdown = () => {
            // Ensure the default option is preserved
            const existingOptions = courseSelectAdmin.querySelectorAll('option:not([value=""])');
            if (existingOptions.length === 0) {
                COURSE_OPTIONS.forEach(course => {
                    const option = document.createElement('option');
                    option.value = course;
                    option.textContent = course;
                    courseSelectAdmin.appendChild(option);
                });
            }
        };
        populateCourseDropdown();


        logoutBtn.addEventListener('click', () => {
            localStorage.removeItem('adminLoggedIn');
            window.location.href = 'admin.html';
        });
        
        const loadStudents = () => {
            const records = JSON.parse(localStorage.getItem('peiRecords')) || [];
            studentListContainer.innerHTML = ''; // Clear existing list

            records.forEach(record => {
                const row = document.createElement('tr');
                row.innerHTML = `
                    <td>${record.id}</td>
                    <td>${record.name}</td>
                    <td>${record.course}</td>
                    <td>${record.passingYear}</td>
                    <td>
                        <button class="action-btn edit-btn" data-id="${record.id}"><i class="fas fa-edit"></i> Edit</button>
                        <button class="action-btn delete-btn" data-id="${record.id}"><i class="fas fa-trash"></i> Delete</button>
                    </td>
                `;
                studentListContainer.appendChild(row);
            });
            attachEventListeners();
        };

        const attachEventListeners = () => {
            document.querySelectorAll('.delete-btn').forEach(btn => {
                // Use event delegation to get the correct data-id
                btn.addEventListener('click', (e) => {
                    const idToDelete = e.target.closest('button').dataset.id;
                    deleteStudent(idToDelete);
                });
            });
            document.querySelectorAll('.edit-btn').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    alert(`Editing record ${e.target.closest('button').dataset.id}. For this offline system, please manually re-enter the data in the form to save changes.`);
                });
            });
        };

        const deleteStudent = (idToDelete) => {
            if (confirm(`Are you sure you want to permanently delete record ${idToDelete}? This action cannot be undone.`)) {
                let records = JSON.parse(localStorage.getItem('peiRecords'));
                records = records.filter(record => record.id !== idToDelete);
                localStorage.setItem('peiRecords', JSON.stringify(records));
                loadStudents();
                alert('Record Deleted Successfully.');
            }
        };

        const addStudent = (e) => {
            e.preventDefault();
            let records = JSON.parse(localStorage.getItem('peiRecords'));

            // Collect form data
            const newRecord = {
                id: document.getElementById('certNumber_admin').value.trim().toUpperCase(),
                name: document.getElementById('studentName_admin').value.trim().toUpperCase(),
                fatherName: document.getElementById('fatherName_admin').value.trim().toUpperCase(),
                cnic: document.getElementById('cnic_admin').value.trim(),
                course: document.getElementById('course_admin').value.trim(),
                duration: document.getElementById('duration_admin').value.trim(),
                passingYear: document.getElementById('passingYear_admin').value.trim(),
                grade: document.getElementById('grade_admin').value.trim().toUpperCase(),
                photoUrl: document.getElementById('photoUrl_admin').value.trim() || 'default_student_photo_placeholder.jpg',
                certificateUrl: document.getElementById('certUrl_admin').value.trim() || 'default_certificate_mockup_placeholder.jpg',
                qrCodeUrl: 'auto_generated_qr_placeholder.png', // Simplified placeholder
                verified: true
            };

            // Check if record exists (for both Add and Edit - simplified)
            const existingIndex = records.findIndex(record => record.id === newRecord.id);

            if (existingIndex !== -1) {
                // Edit existing record
                if (confirm(`Record ${newRecord.id} already exists. Do you want to overwrite it with the new data?`)) {
                    records[existingIndex] = newRecord;
                    localStorage.setItem('peiRecords', JSON.stringify(records));
                    alert('Record Updated Successfully!');
                } else {
                    return; // Stop if the user cancels overwrite
                }
            } else {
                // Add new record
                records.push(newRecord);
                localStorage.setItem('peiRecords', JSON.stringify(records));
                alert('New Student Record Added Successfully!');
            }

            addStudentForm.reset();
            loadStudents(); // Reload the table to show the new data
        };

        addStudentForm.addEventListener('submit', addStudent);
        loadStudents(); // Initial load of table
    }
});
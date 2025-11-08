// Database gerakan latihan
const exerciseDatabase = {
    "leg": {
        name: "Latihan Kaki (Leg Day)",
        description: "Latihan kaki penting untuk keseimbangan tubuh dan meningkatkan kekuatan secara keseluruhan.",
        steps: [
            "Lakukan pemanasan dengan jogging ringan selama 5-10 menit",
            "Squat: 4 set x 8-12 repetisi (fokus pada bentuk yang benar)",
            "Leg Press: 4 set x 10-15 repetisi",
            "Leg Extension: 3 set x 12-15 repetisi",
            "Hamstring Curl: 3 set x 12-15 repetisi",
            "Calf Raises: 4 set x 15-20 repetisi",
            "Lakukan pendinginan dan peregangan selama 5-10 menit"
        ],
        tips: "Pastikan menjaga bentuk yang benar untuk menghindari cedera. Tingkatkan berat secara bertahap."
    },
    "chest": {
        name: "Latihan Dada (Chest Day)",
        description: "Latihan dada membantu membentuk otot pectoralis major dan minor.",
        steps: [
            "Pemanasan dengan push-up ringan atau kabel crossover",
            "Bench Press: 4 set x 8-12 repetisi",
            "Incline Dumbbell Press: 3 set x 10-12 repetisi",
            "Cable Crossover: 3 set x 12-15 repetisi",
            "Pec Deck Fly: 3 set x 12-15 repetisi",
            "Push-up: 3 set hingga failure",
            "Pendinginan dengan peregangan dada"
        ],
        tips: "Jaga bahu tetap stabil dan jangan mengunci siku saat mengangkat berat."
    },
    "back": {
        name: "Latihan Punggung (Back Day)",
        description: "Latihan punggung penting untuk postur tubuh dan kekuatan inti.",
        steps: [
            "Pemanasan dengan latihan pull-down ringan",
            "Deadlift: 4 set x 6-10 repetisi (hati-hati dengan bentuk)",
            "Lat Pull-down: 4 set x 10-12 repetisi",
            "Bent-over Row: 3 set x 8-12 repetisi",
            "Seated Row: 3 set x 10-12 repetisi",
            "Face Pull: 3 set x 15-20 repetisi",
            "Pendinginan dengan peregangan punggung"
        ],
        tips: "Fokus pada kontraksi otot punggung, bukan hanya mengangkat berat."
    },
    "shoulder": {
        name: "Latihan Bahu (Shoulder Day)",
        description: "Latihan bahu membantu membentuk otot deltoid yang simetris.",
        steps: [
            "Pemanasan dengan rotasi bahu dan light dumbbell press",
            "Overhead Press: 4 set x 8-12 repetisi",
            "Dumbbell Lateral Raise: 3 set x 12-15 repetisi",
            "Front Raise: 3 set x 12-15 repetisi",
            "Rear Delt Fly: 3 set x 12-15 repetisi",
            "Shrugs: 4 set x 10-15 repetisi",
            "Pendinginan dengan peregangan bahu"
        ],
        tips: "Jangan mengangkat berat berlebihan yang mengorbankan bentuk yang benar."
    },
    "arm": {
        name: "Latihan Lengan (Arm Day)",
        description: "Latihan lengan fokus pada biceps, triceps, dan forearm.",
        steps: [
            "Pemanasan dengan light curls dan push-downs",
            "Barbell Curl: 4 set x 8-12 repetisi",
            "Hammer Curl: 3 set x 10-12 repetisi",
            "Triceps Push-down: 4 set x 10-12 repetisi",
            "Overhead Triceps Extension: 3 set x 10-12 repetisi",
            "Preacher Curl: 3 set x 10-12 repetisi",
            "Pendinginan dengan peregangan lengan"
        ],
        tips: "Kontrol gerakan, jangan gunakan momentum untuk mengangkat berat."
    },
    "squat": {
        name: "Squat",
        description: "Squat adalah latihan compound yang melatih seluruh tubuh, terutama kaki dan inti.",
        steps: [
            "Berdiri dengan kaki selebar bahu, jari kaki mengarah sedikit keluar",
            "Turunkan tubuh dengan mendorong pinggul ke belakang seperti akan duduk",
            "Jaga dada terangkat dan punggung lurus",
            "Turun hingga paha sejajar dengan lantai atau lebih rendah jika memungkini",
            "Dorong melalui tumit untuk kembali ke posisi berdiri",
            "Jaga inti tetap kencang selama gerakan"
        ],
        tips: "Pastikan lutut sejajar dengan jari kaki, jangan biarkan lutut menekuk ke dalam."
    },
    "deadlift": {
        name: "Deadlift",
        description: "Deadlift adalah latihan compound yang melatih punggung bawah, kaki, dan cengkeraman.",
        steps: [
            "Berdiri dengan kaki selebar bahu, barbell di atas kaki",
            "Tekuk pinggul dan lutut, pegang barbell dengan pegangan overhand atau mixed",
            "Jaga punggung lurus, dada terangkat, dan bahu ke belakang",
            "Angkat barbell dengan meluruskan pinggul dan lutut secara bersamaan",
            "Jaga barbell dekat dengan tubuh selama gerakan",
            "Di puncak, kencangkan glutes dan jangan hiperekstensi punggung",
            "Turunkan barbell dengan kontrol ke posisi awal"
        ],
        tips: "Selalu jaga punggung lurus. Jangan bulatkan punggung saat mengangkat."
    },
    "bench press": {
        name: "Bench Press",
        description: "Bench press adalah latihan dasar untuk membangun kekuatan dan massa otot dada.",
        steps: [
            "Berbaring di bangku datar dengan kaki menapak kuat di lantai",
            "Pegang barbell dengan tangan sedikit lebih lebar dari bahu",
            "Turunkan barbell secara terkontrol ke dada bagian tengah",
            "Jaga siku membentuk sudut 45-60 derajat dari tubuh",
            "Dorong barbell kembali ke posisi awal dengan kuat",
            "Jangan mengunci siku sepenuhnya di puncak gerakan"
        ],
        tips: "Jaga bahu tetap menempel di bangku dan jangan mengangkat pinggul."
    }
};

// Data jadwal latihan (diambil dari localStorage/admin)
let workoutSchedule = {};

// DOM Elements
const loadingScreen = document.getElementById('loadingScreen');
const mainContent = document.getElementById('mainContent');
const workoutDays = document.getElementById('workoutDays');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const searchResults = document.getElementById('searchResults');

// Initialize the app
function init() {
    // Simulate loading time
    setTimeout(() => {
        loadingScreen.style.opacity = '0';
        setTimeout(() => {
            loadingScreen.style.display = 'none';
            mainContent.style.display = 'block';
            loadWorkoutData();
            renderWorkoutDays();
        }, 500);
    }, 2500);
    
    // Event listeners
    searchBtn.addEventListener('click', performSearch);
    searchInput.addEventListener('keyup', (e) => {
        if (e.key === 'Enter') {
            performSearch();
        }
    });
}

// Load workout data from admin
function loadWorkoutData() {
    // Mengambil data dari localStorage (disimpan oleh admin)
    const savedData = localStorage.getItem('gymWorkoutSchedule');
    if (savedData) {
        workoutSchedule = JSON.parse(savedData);
    } else {
        // Default data jika no admin data exists
        workoutSchedule = {
            senin: { muscleGroup: 'Chest & Triceps', exercises: [
                { name: 'Bench Press', sets: 4, reps: '8-12' },
                { name: 'Incline Dumbbell Press', sets: 3, reps: '10-12' },
                { name: 'Triceps Pushdown', sets: 3, reps: '12-15' }
            ] },
            selasa: { muscleGroup: 'Back & Biceps', exercises: [
                { name: 'Deadlift', sets: 4, reps: '6-10' },
                { name: 'Lat Pulldown', sets: 3, reps: '10-12' },
                { name: 'Barbell Curl', sets: 3, reps: '8-12' }
            ] },
            rabu: { muscleGroup: 'Legs', exercises: [
                { name: 'Squat', sets: 4, reps: '8-12' },
                { name: 'Leg Press', sets: 3, reps: '10-15' },
                { name: 'Leg Extension', sets: 3, reps: '12-15' }
            ] },
            kamis: { muscleGroup: 'Shoulders', exercises: [
                { name: 'Overhead Press', sets: 4, reps: '8-12' },
                { name: 'Lateral Raise', sets: 3, reps: '12-15' },
                { name: 'Front Raise', sets: 3, reps: '12-15' }
            ] },
            jumat: { muscleGroup: 'Full Body', exercises: [
                { name: 'Deadlift', sets: 3, reps: '6-8' },
                { name: 'Bench Press', sets: 3, reps: '8-10' },
                { name: 'Pull-ups', sets: 3, reps: 'Max' }
            ] }
        };
        // Save default data to localStorage
        localStorage.setItem('gymWorkoutSchedule', JSON.stringify(workoutSchedule));
    }
}

// Render workout days
function renderWorkoutDays() {
    workoutDays.innerHTML = '';
    
    const days = ['senin', 'selasa', 'rabu', 'kamis', 'jumat'];
    
    days.forEach(day => {
        const dayData = workoutSchedule[day];
        if (!dayData) return;
        
        const dayCard = document.createElement('div');
        dayCard.className = 'day-card';
        dayCard.dataset.day = day;
        
        const dayName = day.charAt(0).toUpperCase() + day.slice(1);
        
        let exercisesHtml = '';
        if (dayData.exercises && dayData.exercises.length > 0) {
            dayData.exercises.forEach((exercise, index) => {
                exercisesHtml += `
                    <div class="exercise-item">
                        <div class="exercise-info">
                            <h4>${exercise.name}</h4>
                            <p>${exercise.sets} set x ${exercise.reps} repetisi</p>
                        </div>
                    </div>
                `;
            });
        }
        
        dayCard.innerHTML = `
            <h3>${dayName}</h3>
            <p>Kelompok Otot: <span class="muscle-group">${dayData.muscleGroup || '<span class="empty">Belum diatur</span>'}</span></p>
            <div class="exercises-list">
                ${exercisesHtml || '<p class="empty">Belum ada latihan</p>'}
            </div>
        `;
        
        workoutDays.appendChild(dayCard);
    });
}

// Perform search
function performSearch() {
    const query = searchInput.value.trim().toLowerCase();
    
    if (!query) {
        alert('Masukkan kata kunci pencarian!');
        return;
    }
    
    // Clear previous results
    searchResults.innerHTML = '';
    searchResults.style.display = 'block';
    
    // Find matching exercises
    const matches = [];
    
    for (const key in exerciseDatabase) {
        if (key.includes(query) || 
            exerciseDatabase[key].name.toLowerCase().includes(query) ||
            exerciseDatabase[key].description.toLowerCase().includes(query)) {
            matches.push(exerciseDatabase[key]);
        }
    }
    
    // Display results
    if (matches.length > 0) {
        matches.forEach(exercise => {
            const exerciseDetail = document.createElement('div');
            exerciseDetail.className = 'exercise-detail';
            
            let stepsHtml = '';
            exercise.steps.forEach(step => {
                stepsHtml += `<li>${step}</li>`;
            });
            
            exerciseDetail.innerHTML = `
                <h3>${exercise.name}</h3>
                <p>${exercise.description}</p>
                <p><strong>Tips:</strong> ${exercise.tips}</p>
                <h4>Cara Melakukan:</h4>
                <ol class="exercise-steps">
                    ${stepsHtml}
                </ol>
            `;
            
            searchResults.appendChild(exerciseDetail);
        });
    } else {
        searchResults.innerHTML = '<div class="no-results">Tidak ditemukan gerakan latihan dengan kata kunci tersebut.</div>';
    }
    
    // Scroll to results
    searchResults.scrollIntoView({ behavior: 'smooth' });
}

// Initialize the app
init();
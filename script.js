let students = [];
let currentQuestionIdx = 0;
let currentTool = 'pen'; 
let currentResponder = "";

// حفظ حالة كل سؤال (هل تم حله أم لا، ومن أجاب)
let questionStates = {};

// الأسئلة مع دمج فروع سؤال التوصيل رقم 5 في شاشة واحدة
const questions = [
    // --- Exercise 1.1 ---
    { title: "Exercise 1.1 - Q1 (a)", text: "1. a) Draw a factor tree for 120 that starts with 6 × 20." },
    { title: "Exercise 1.1 - Q1 (b)", text: "1. b) Compare your answer to a partner’s. Are your trees the same or different?" },
    { title: "Exercise 1.1 - Q1 (c)", text: "1. c) Draw some different factor trees for 120. Can you say how many different trees are possible?" },
    { title: "Exercise 1.1 - Q1 (d)", text: "1. d) Do all factor trees for 120 have the same end points?" },
    
    { title: "Exercise 1.1 - Q2 (a)", text: "2. a) Complete this factor tree for 108." },
    { title: "Exercise 1.1 - Q2 (b)", text: "2. b) Draw a different factor tree for 108." },
    { title: "Exercise 1.1 - Q2 (c)", text: "2. c) Write 108 as a product of its prime factors." },
    { title: "Exercise 1.1 - Q2 (d)", text: "2. d) Compare your factor trees and your product of prime factors with a partner's. Have you drawn the same trees or different ones? Are your trees correct?" },

    { title: "Exercise 1.1 - Q3 (a)", text: "3. a) Draw a factor tree for 200 that starts with 10 × 20." },
    { title: "Exercise 1.1 - Q3 (b)", text: "3. b) Write 200 as a product of prime numbers." },
    { title: "Exercise 1.1 - Q3 (c)", text: "3. c) Compare your factor tree with a partner's. Have you drawn the same tree or different ones? Are your trees correct?" },
    { title: "Exercise 1.1 - Q3 (d)", text: "3. d) How many different factor trees can you draw for 200 that start with 10 × 20?" },

    { title: "Exercise 1.1 - Q4 (a)", text: "4. a) Draw a factor tree for 330." },
    { title: "Exercise 1.1 - Q4 (b)", text: "4. b) Write 330 as a product of prime numbers." },

    // --- سؤال التوصيل رقم 5 كاملاً في شاشة واحدة ---
    { 
        title: "Exercise 1.1 - Q5 (Match)", 
        text: "5. Match each number to a product of prime factors (The first one has been done for you: a and i):\na) 20  ------  i) 2² × 5\nb) 24  ------  ii) 2 × 3 × 7\nc) 42  ------  iii) 2² × 3² × 5\nd) 50  ------  iv) 2 × 5²\ne) 180 ------  v) 2³ × 3" 
    },

    { title: "Exercise 1.1 - Q6 (a)", text: "6. Work out the product of: a) 3² × 5 × 7" },
    { title: "Exercise 1.1 - Q6 (b)", text: "6. Work out the product of: b) 2³ × 5³" },
    { title: "Exercise 1.1 - Q6 (c)", text: "6. Work out the product of: c) 2² × 3³ × 11" },
    { title: "Exercise 1.1 - Q6 (d)", text: "6. Work out the product of: d) 2⁴ × 7²" },
    { title: "Exercise 1.1 - Q6 (e)", text: "6. Work out the product of: e) 3 × 17²" },
    { title: "Exercise 1.1 - Q6 (f)", text: "6. Work out the product of: f) 275" },

    { title: "Exercise 1.1 - Q7 (a)", text: "7. Write each of these numbers as a product of prime factors: a) 28" },
    { title: "Exercise 1.1 - Q7 (b)", text: "7. Write each of these numbers as a product of prime factors: b) 60" },
    { title: "Exercise 1.1 - Q7 (c)", text: "7. Write each of these numbers as a product of prime factors: c) 72" },
    { title: "Exercise 1.1 - Q7 (d)", text: "7. Write each of these numbers as a product of prime factors: d) 153" },
    { title: "Exercise 1.1 - Q7 (e)", text: "7. Write each of these numbers as a product of prime factors: e) 190" },
    { title: "Exercise 1.1 - Q7 (f)", text: "7. Write each of these numbers as a product of prime factors: f) 275" },

    { title: "Exercise 1.1 - Q8 (a)", text: "8. a) Copy the table and write each number as a product of prime numbers (35, 70, 140, 280)." },
    { title: "Exercise 1.1 - Q8 (b)", text: "8. b) Add more rows to the table to continue the pattern." },

    { title: "Exercise 1.1 - Q9 (a)", text: "9. a) Write 1001 as a product of prime numbers." },
    { title: "Exercise 1.1 - Q9 (b)", text: "9. b) Write 4004 as a product of prime numbers." },
    { title: "Exercise 1.1 - Q9 (c)", text: "9. c) Write 6006 as a product of prime numbers." },

    { title: "Exercise 1.1 - Q10 (a)", text: "10. a) Use a factor tree to write 132 as a product of prime numbers." },
    { title: "Exercise 1.1 - Q10 (b)", text: "10. b) Write 150 as a product of prime numbers." },
    { title: "Exercise 1.1 - Q10 (c)", text: "10. c) 132 × 150 = 19 800. Use this fact to write 19 800 as a product of prime numbers." },

    // --- Page 16 (Next section) ---
    { title: "Page 16 - Q11 (a - i)", text: "11. a) Write each of these numbers as a product of prime numbers: i) 15" },
    { title: "Page 16 - Q11 (a - ii)", text: "11. a) Write each of these numbers as a product of prime numbers: ii) 15²" },
    { title: "Page 16 - Q11 (a - iii)", text: "11. a) Write each of these numbers as a product of prime numbers: iii) 28" },
    { title: "Page 16 - Q11 (a - iv)", text: "11. a) Write each of these numbers as a product of prime numbers: iv) 28²" },
    { title: "Page 16 - Q11 (a - v)", text: "11. a) Write each of these numbers as a product of prime numbers: v) 36" },
    { title: "Page 16 - Q11 (a - vi)", text: "11. a) Write each of these numbers as a product of prime numbers: vi) 36²" },
    { title: "Page 16 - Q11 (b)", text: "11. b) What do you notice about your answers to i and ii, iii and iv, v and vi?" },
    { title: "Page 16 - Q11 (c)", text: "11. c) If 96 = 2⁵ × 3, show how to find the prime factors of 96². Will your method work for all numbers?" },

    { title: "Page 16 - Q12 (a)", text: "12. Given 40 = 2×2×2×5 and 28 = 2×2×7. Use these facts to find: a) the HCF of 40 and 28" },
    { title: "Page 16 - Q12 (b)", text: "12. Given 40 = 2×2×2×5 and 28 = 2×2×7. Use these facts to find: b) the LCM of 40 and 28" },

    { title: "Page 16 - Q13 (a)", text: "13. Given 450 = 2×3×3×5×5 and 60 = 2×2×3×5. Use these facts to find: a) the HCF of 450 and 60" },
    { title: "Page 16 - Q13 (b)", text: "13. Given 450 = 2×3×3×5×5 and 60 = 2×2×3×5. Use these facts to find: b) the LCM of 450 and 60" },

    { title: "Page 16 - Q14 (a)", text: "14. Given 180 = 2²×3²×5 and 54 = 2×3³. Use these facts to find: a) the HCF of 180 and 54" },
    { title: "Page 16 - Q14 (b)", text: "14. Given 180 = 2²×3²×5 and 54 = 2×3³. Use these facts to find: b) the LCM of 180 and 54" },

    { title: "Page 16 - Q15 (a)", text: "15. a) Write 45 as a product of prime numbers." },
    { title: "Page 16 - Q15 (b)", text: "15. b) Write 75 as a product of prime numbers." },
    { title: "Page 16 - Q15 (c)", text: "15. c) Find the LCM of 45 and 75." },
    { title: "Page 16 - Q15 (d)", text: "15. d) Find the HCF of 45 and 75." },

    { title: "Page 16 - Q16 (a)", text: "16. a) Draw factor trees to find the LCM of 90 and 140." },
    { title: "Page 16 - Q16 (b)", text: "16. b) Compare your answer with a partner's. Did you draw the same factor trees? Have you both got the same answer?" },

    { title: "Page 16 - Q17 (a)", text: "17. a) Write 396 as a product of prime numbers." },
    { title: "Page 16 - Q17 (b)", text: "17. b) Write 168 as a product of prime numbers." },
    { title: "Page 16 - Q17 (c)", text: "17. c) Find the HCF of 396 and 168." },
    { title: "Page 16 - Q17 (d)", text: "17. d) Find the LCM of 396 and 168." },

    { title: "Page 16 - Q18 (a)", text: "18. a) Find the HCF of 34 and 58." },
    { title: "Page 16 - Q18 (b)", text: "18. b) Find the LCM of 34 and 58." },

    { title: "Page 16 - Q19", text: "19. Show that the HCF of 63 and 110 is 1." },

    { title: "Page 16 - Q20 (a)", text: "20. Given 37 and 47 are prime numbers: a) What is the HCF of 37 and 47?" },
    { title: "Page 16 - Q20 (b)", text: "20. b) What is the LCM of 37 and 47?" },
    { title: "Page 16 - Q20 (c)", text: "20. c) Write a rule for finding the HCF and LCM of two prime numbers." },
    { title: "Page 16 - Q20 (d)", text: "20. d) Compare your answer to part c with a partner's answer. Check your rules by finding the HCF and LCM of 39 and 83." }
];

let canvas, ctx;
let painting = false;

window.addEventListener('DOMContentLoaded', () => {
    canvas = document.getElementById('whiteboard');
    if(canvas) {
        ctx = canvas.getContext('2d');
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 3;
        ctx.lineCap = 'round';

        canvas.addEventListener('mousedown', startPosition);
        canvas.addEventListener('mouseup', finishedPosition);
        canvas.addEventListener('mousemove', draw);

        canvas.addEventListener('touchstart', (e) => {
            let touch = e.touches[0];
            let mouseEvent = new MouseEvent('mousedown', { clientX: touch.clientX, clientY: touch.clientY });
            canvas.dispatchEvent(mouseEvent);
        }, { passive: true });

        canvas.addEventListener('touchend', () => {
            let mouseEvent = new MouseEvent('mouseup', {});
            canvas.dispatchEvent(mouseEvent);
        }, { passive: true });

        canvas.addEventListener('touchmove', (e) => {
            let touch = e.touches[0];
            let mouseEvent = new MouseEvent('mousemove', { clientX: touch.clientX, clientY: touch.clientY });
            canvas.dispatchEvent(mouseEvent);
        }, { passive: true });
    }
});

function setTool(tool) {
    currentTool = tool;
    document.getElementById('pen-btn').classList.remove('active-tool');
    document.getElementById('eraser-btn').classList.remove('active-tool');
    
    if(tool === 'pen') {
        document.getElementById('pen-btn').classList.add('active-tool');
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 3;
    } else {
        document.getElementById('eraser-btn').classList.add('active-tool');
        ctx.strokeStyle = '#1a202c'; 
        ctx.lineWidth = 20; 
    }
}

function getMousePos(canvas, evt) {
    let rect = canvas.getBoundingClientRect();
    return {
        x: (evt.clientX - rect.left) * (canvas.width / rect.width),
        y: (evt.clientY - rect.top) * (canvas.height / rect.height)
    };
}

function startPosition(e) {
    painting = true;
    draw(e);
}

function finishedPosition() {
    painting = false;
    ctx.beginPath();
}

function draw(e) {
    if(!painting) return;
    let pos = getMousePos(canvas, e);
    ctx.lineTo(pos.x, pos.y);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(pos.x, pos.y);
}

function clearCanvas() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
}

function handleStudentInput(e) {
    if(e.key === 'Enter') {
        addStudent();
    }
}

function addStudent() {
    const input = document.getElementById('student-name');
    const name = input.value.trim();
    if(name) {
        students.push({ name: name, score: 0 });
        input.value = '';
        renderStudents();
    }
}

function renderStudents() {
    const container = document.getElementById('students-container');
    container.innerHTML = students.map(s => `<span class="chip">🌸 ${s.name}</span>`).join('');
}

function startQuiz() {
    if(students.length === 0) {
        alert('الرجاء إدخال اسم طالب واحد على الأقل لنبدأ!');
        return;
    }
    document.getElementById('screen-1').classList.remove('active');
    document.getElementById('screen-2').classList.add('active');
    updateLiveScores();
    loadQuestion();
}

function pickRandomStudent() {
    if(students.length === 0) return;
    const randomIndex = Math.floor(Math.random() * students.length);
    currentResponder = students[randomIndex].name;
    document.getElementById('current-responder-badge').innerText = `🎯 دور البطل/ة: ${currentResponder}`;
}

function updateLiveScores() {
    const box = document.getElementById('live-scores-box');
    box.innerHTML = `<span style="font-weight: 700; color: #97266d; margin-left: 5px;">نقاط الأبطال:</span>` + 
        students.map(s => `<div class="live-score-item">🌸 ${s.name}: <strong>${s.score} ⭐</strong></div>`).join('');
}

function loadQuestion() {
    const q = questions[currentQuestionIdx];
    document.getElementById('question-title').innerText = q.title;
    document.getElementById('question-text').innerText = q.text;
    
    updateLiveScores();
    
    // إذا كان السؤال تم الإجابة عليه من قبل، استرجع حالته
    if (questionStates[currentQuestionIdx]) {
        const state = questionStates[currentQuestionIdx];
        currentResponder = state.responder;
        document.getElementById('current-responder-badge').innerText = `🎯 دور البطل/ة: ${currentResponder} (سابق)`;
        document.getElementById('eval-buttons').style.display = 'none';
        document.getElementById('next-btn').style.display = 'inline-block';
    } else {
        clearCanvas();
        setTool('pen');
        pickRandomStudent();
        document.getElementById('eval-buttons').style.display = 'flex';
        document.getElementById('next-btn').style.display = 'none';
    }
}

function judgeAnswer(isCorrect) {
    const student = students.find(s => s.name === currentResponder);

    if(isCorrect) {
        if(student) student.score += 1;
        triggerFlyingEmojis(['🌸', '💖', '⭐', '🌟', '🎉']);
    } else {
        triggerFlyingEmojis(['😢', '💔', '😞']);
    }

    // حفظ حالة السؤال
    questionStates[currentQuestionIdx] = {
        responder: currentResponder,
        isAnswered: true
    };

    document.getElementById('eval-buttons').style.display = 'none';
    document.getElementById('next-btn').style.display = 'inline-block';

    updateLiveScores();
}

function triggerFlyingEmojis(emojiList) {
    const container = document.getElementById('flying-emojis-container');
    for (let i = 0; i < 15; i++) {
        setTimeout(() => {
            const span = document.createElement('span');
            span.className = 'flying-emoji';
            span.innerText = emojiList[Math.floor(Math.random() * emojiList.length)];
            span.style.left = Math.random() * 90 + 'vw';
            span.style.animationDuration = (Math.random() * 1 + 1.5) + 's';
            container.appendChild(span);
            setTimeout(() => span.remove(), 2500);
        }, i * 100);
    }
}

function nextQuestion() {
    currentQuestionIdx++;
    if(currentQuestionIdx < questions.length) {
        loadQuestion();
    } else {
        showResults();
    }
}

function prevQuestion() {
    if(currentQuestionIdx > 0) {
        currentQuestionIdx--;
        loadQuestion();
    }
}

function showResults() {
    document.getElementById('screen-2').classList.remove('active');
    document.getElementById('screen-3').classList.add('active');
    
    const sortedStudents = [...students].sort((a, b) => b.score - a.score);
    const topStudent = sortedStudents[0];

    const topBanner = document.getElementById('top-student-banner');
    if(topStudent && topStudent.score > 0) {
        topBanner.innerHTML = `
            <div style="background: linear-gradient(135deg, #f687b3 0%, #d53f8c 100%); color: white; padding: 15px 25px; border-radius: 20px; display: inline-block; box-shadow: 0 10px 25px rgba(237,100,166,0.3); border: 3px solid #fff;">
                <h3 style="font-size: 24px; margin-bottom: 5px;">👑 TOP OF THE CLASS 👑</h3>
                <p style="font-size: 20px; font-weight: 900;">النجيب(ة): ${topStudent.name} بـ ${topStudent.score} نقاط ⭐</p>
            </div>
        `;
    } else {
        topBanner.innerHTML = `<p style="color: #718096; font-weight: bold;">أداء رائع لجميع الطلاب اليوم مع eng.ekhlas!</p>`;
    }
    
    let html = '<ul style="list-style: none; padding: 0;">';
    sortedStudents.forEach((s, idx) => {
        let isTopBadge = (idx === 0 && s.score > 0) ? '👑 [TOP]' : '';
        html += `<li style="background: #fff0f5; margin: 10px 0; padding: 12px 20px; border-radius: 12px; font-weight: 700; display: flex; justify-content: space-between; align-items: center; border: 2px solid #fbb6ce;">
            <span>${idx+1}. 🌸 ${s.name} ${isTopBadge}</span>
            <span style="color: #d53f8c; font-size: 18px;">${s.score} نقطة ⭐</span>
        </li>`;
    });
    html += '</ul>';
    document.getElementById('final-scoreboard').innerHTML = html;
}
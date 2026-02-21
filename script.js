// Game state
let gameState = {
    board: [],
    currentPlayer: 1,
    player1Pos: { x: 0, y: 0 },
    player2Pos: { x: 9, y: 9 },
    player1Score: 0,
    player2Score: 0,
    player1Lives: 3,
    player2Lives: 3,
    gameActive: false,
    bombPlaced: false,
    currentBomb: null,
    selectedCell: null,
    gameMode: null, // 'pvp' or 'pvc'
    isComputerTurn: false,
    powerUps: [],
    player1Shield: false,
    player2Shield: false,
    player1Frozen: false,
    player2Frozen: false,
    turnCount: 0,
    quizContext: 'bomb', // 'bomb' | 'unfreeze'
    player1UnfreezeAttemptsLeft: 3,
    player2UnfreezeAttemptsLeft: 3,
    soundEnabled: true
};

// Quiz questions from Unit 1 - Thermal Changes
const quizQuestions = [
    // الدرس الأول: التغيرات الحرارية المصاحبة للتغيرات الفيزيائية
    {
        question: "ما هي العملية التي تمثل تحولاً ماصاً للحرارة؟",
        answers: ["التجمد", "الانصهار", "التكاثف", "الترسيب"],
        correct: 1
    },
    {
        question: "أي من العمليات التالية طاردة للحرارة؟",
        answers: ["التبخر", "التسامي", "التجمد", "الانصهار"],
        correct: 2
    },
    {
        question: "ماذا يسمى التغير الحراري المصاحب لذوبان المذاب في المذيب؟",
        answers: ["حرارة التبخر", "حرارة الذوبان", "حرارة التكثيف", "حرارة الانصهار"],
        correct: 1
    },
    {
        question: "ذوبان هيدروكسيد الصوديوم في الماء هو عملية:",
        answers: ["ماصة للحرارة", "طاردة للحرارة", "بدون تغير حراري", "متغيرة حسب الظروف"],
        correct: 1
    },
    {
        question: "ذوبان نترات الأمونيوم في الماء هو عملية:",
        answers: ["طاردة للحرارة", "ماصة للحرارة", "بدون تغير حراري", "متغيرة حسب الظروف"],
        correct: 1
    },
    {
        question: "ما هي الأملاح التي ترتبط جزيئاتها بالماء؟",
        answers: ["الأملاح البسيطة", "الأملاح المتهدرة", "الأملاح المعقدة", "الأملاح العضوية"],
        correct: 1
    },
    {
        question: "عند تسخين كبريتات النحاس المتهدرة، فإنها:",
        answers: ["تمتص حرارة", "تطلق حرارة", "لا تتغير حرارياً", "تتبخر"],
        correct: 0
    },
    {
        question: "في دورة التبريد بالثلاجة، يستخدم الفريون لأنه:",
        answers: ["يتحول من سائل لغاز ماص", "يتحول من غاز لسائل طارد", "كلاهما صحيح", "لا شيء مما ذكر"],
        correct: 2
    },
    {
        question: "الكمادات الباردة الفورية تعمل على:",
        answers: ["رفع درجة الحرارة", "خفض درجة الحرارة", "عدم تغيير الحرارة", "تغيير لون الجلد"],
        correct: 1
    },
    {
        question: "الكمادات الساخنة الفورية تحتوي على:",
        answers: ["نترات الأمونيوم", "كبريتات المغنيسيوم", "هيدروكسيد الصوديوم", "كلوريد الصوديوم"],
        correct: 1
    },
    // الدرس الثاني: التغيرات الحرارية المصاحبة للتفاعلات الكيميائية
    {
        question: "التفاعلات الطاردة للحرارة هي التي:",
        answers: ["تمتص طاقة", "تطلق طاقة", "لا تغير الطاقة", "تخزن الطاقة"],
        correct: 1
    },
    {
        question: "تفاعل الفلزات مع الأحماض هو تفاعل:",
        answers: ["ماس للحرارة", "طارد للحرارة", "محايد حرارياً", "متغير"],
        correct: 1
    },
    {
        question: "تفاعل الترميت يستخدم في:",
        answers: ["الطبخ", "لحام السكك الحديدية", "تنقية الماء", "توليد الكهرباء"],
        correct: 1
    },
    {
        question: "التفاعلات الماصة للحرارة:",
        answers: ["ترفع حرارة الوسط", "تخفض حرارة الوسط", "لا تغير الحرارة", "تغير اللون فقط"],
        correct: 1
    },
    {
        question: "تفاعل هيدروكسيد الباريوم مع كلوريد الأمونيوم هو تفاعل:",
        answers: ["طارد للحرارة", "ماس للحرارة", "محايد", "انفجاري"],
        correct: 1
    },
    {
        question: "في مخططات الطاقة، التفاعل الطارد تكون طاقة النواتج:",
        answers: ["أعلى من المتفاعلات", "أقل من المتفاعلات", "مساوية للمتفاعلات", "صفر"],
        correct: 1
    },
    {
        question: "قانون بقاء الطاقة ينص على أن الطاقة:",
        answers: ["تفنى", "تستحدث", "تتحول من صورة لأخرى", "تتلاشى"],
        correct: 2
    },
    {
        question: "كسر الروابط الكيميائية هو عملية:",
        answers: ["طاردة للحرارة", "ماسة للحرارة", "محايدة", "انفجارية"],
        correct: 1
    },
    {
        question: "تكوين الروابط الجديدة هو عملية:",
        answers: ["ماسة للحرارة", "طاردة للحرارة", "محايدة", "بطيئة"],
        correct: 1
    },
    {
        question: "في التفاعل الكيميائي، الطاقة الإجمالية تعتمد على:",
        answers: ["كسر الروابط فقط", "تكوين الروابط فقط", "الفرق بين كسر وتكوين الروابط", "درجة الحرارة فقط"],
        correct: 2
    },
    // الدرس الثالث: الاحتراق والأكسدة والاختزال
    {
        question: "الاحتراق هو اتحاد الوقود مع:",
        answers: ["النيتروجين", "الهيدروجين", "الأكسجين", "ثاني أكسيد الكربون"],
        correct: 2
    },
    {
        question: "مثلث النار يتكون من:",
        answers: ["وقود وأكسجين", "وقود وأكسجين وحرارة", "أكسجين وحرارة", "وقود وحرارة"],
        correct: 1
    },
    {
        question: "أي أنواع الوقود التالية أحفوري؟",
        answers: ["الخشب", "الفحم", "الإيثانول", "الهيدروجين"],
        correct: 1
    },
    {
        question: "القيمة الحرارية للوقود هي الطاقة الناتجة عن احتراق:",
        answers: ["كيلوغرام واحد", "جرام واحد", "طن واحد", "لتر واحد"],
        correct: 1
    },
    {
        question: "الأكسدة هي عملية تؤدي إلى:",
        answers: ["زيادة الأكسجين", "نقص الأكسجين", "زيادة الهيدروجين", "نقص النيتروجين"],
        correct: 0
    },
    {
        question: "الاختزال هو عملية تؤدي إلى:",
        answers: ["زيادة الأكسجين", "نقص الأكسجين", "زيادة النيتروجين", "زيادة الفلور"],
        correct: 1
    },
    {
        question: "العامل المؤكسد هو المادة التي:",
        answers: ["تمنح الأكسجين", "تنتزع الأكسجين", "تمنح الهيدروجين", "تنتزع النيتروجين"],
        correct: 0
    },
    {
        question: "العامل المختزل هو المادة التي:",
        answers: ["تمنح الأكسجين", "تنتزع الأكسجين", "تمنح النيتروجين", "تنتزع الفلور"],
        correct: 1
    },
    {
        question: "إطفاء حرائق الصوديوم بالماء:",
        answers: ["آمن", "خطير جداً", "ممكن", "مفضل"],
        correct: 1
    },
    {
        question: "إطفاء حرائق البترول بالماء:",
        answers: ["فعال", "غير فعال", "ممكن", "مفضل"],
        correct: 1
    },
    // أسئلة إضافية من المفاهيم العلمية
    {
        question: "العمليات الماصة للحرارة هي عمليات:",
        answers: ["فيزيائية فقط", "كيميائية فقط", "فيزيائية أو كيميائية", "بيولوجية فقط"],
        correct: 2
    },
    {
        question: "العمليات الطاردة للحرارة تطلق طاقة إلى:",
        answers: ["الفراغ", "الوسط المحيط", "داخل المادة", "لا تطلق طاقة"],
        correct: 1
    },
    {
        question: "حرارة الذوبان هي كمية الحرارة عند ذوبان:",
        answers: ["مذاب في مذيب", "مذيب في مذاب", "مذاب في مذاب", "غاز في سائل"],
        correct: 0
    },
    {
        question: "المواد المتهدرة ترتبط جزيئاتها ب:",
        answers: ["الهواء", "الماء", "النيتروجين", "الأكسجين"],
        correct: 1
    },
    {
        question: "التفاعلات الطاردة ترفع حرارة:",
        answers: ["الفراغ", "الوسط المحيط", "داخل التفاعل فقط", "لا تغير الحرارة"],
        correct: 1
    },
    {
        question: "التفاعلات الماصة تخفض حرارة:",
        answers: ["الفراغ", "الوسط المحيط", "داخل التفاعل فقط", "لا تغير الحرارة"],
        correct: 1
    },
    {
        question: "الاحتراق يصاحبه انبعاث:",
        answers: ["ضوء فقط", "حرارة فقط", "ضوء أو حرارة أو كليهما", "صوت فقط"],
        correct: 2
    },
    {
        question: "كميات الأكسجين تؤثر على:",
        answers: ["لون اللهب", "سرعة الاحتراق", "كل ما سبق", "لا شيء"],
        correct: 2
    },
    {
        question: "الأكسدة والاختزال عمليتان:",
        answers: ["منفصلتان", "مستقلتان", "متلازمتان", "عشوائيتان"],
        correct: 2
    },
    {
        question: "إطفاء الحرائق يعتمد على كسر:",
        answers: ["ضلع واحد من مثلث النار", "ضلعين", "كل الأضلاع", "لا شيء"],
        correct: 0
    },
    // أسئلة علل من الوحدة الأولى
    {
        question: "لماذا نشعر ببرودة اليدين عند تدليكهما بغسول مطهر (كحول)؟",
        answers: ["لأن الكحول دافئ", "لأن الكحول يتبخر وهو عملية ماصة", "لأن الكحول يتبخر وهو عملية طاردة", "لأن الكحول يتفاعل مع الجلد"],
        correct: 1
    },
    {
        question: "لماذا نشعر بدفء اليدين عند ذوبان مسحوق الغسيل فيهما مع الماء؟",
        answers: ["لأن المسحوق بارد", "لأن عملية الذوبان طاردة للحرارة", "لأن عملية الذوبان ماسة للحرارة", "لأن الماء ساخن"],
        correct: 1
    },
    {
        question: "لماذا يُفضل استخدام عدة أكواب من البولي استيرين المتداخلة في تجارب الذوبان؟",
        answers: ["للجمال", "لزيادة العزل الحراري", "للراحة", "للسرعة"],
        correct: 1
    },
    {
        question: "لماذا يجب إضافة الحمض المركز إلى الماء تدريجياً؟",
        answers: ["للسرعة", "للجودة", "لتجنب انطلاق حرارة هائلة", "لللون"],
        correct: 2
    },
    {
        question: "لماذا تُستخدم كمادات الضغط الفورية الباردة لتخفيف التورم؟",
        answers: ["لللون", "للرائحة", "لأنها تخفض الحرارة وتضيق الأوعية", "لأنها ترفع الحرارة"],
        correct: 2
    },
    {
        question: "لماذا تُستخدم الكمادات الساخنة لتخفيف آلام العضلات؟",
        answers: ["للبرودة", "لأنها ترفع الحرارة وتوسع الأوعية", "لأنها تخفض الحرارة", "للرائحة"],
        correct: 1
    },
    {
        question: "لماذا يُستخدم تفاعل الترميت في لحام السكك الحديدية؟",
        answers: ["لأنه رخيص", "لأنه طارد للحرارة بشدة", "لأنه ماس للحرارة", "لأنه سريع"],
        correct: 1
    },
    {
        question: "لماذا يتجمد الماء تحت دورق عند خلط هيدروكسيد الباريوم وكلوريد الأمونيوم؟",
        answers: ["لأن التفاعل طارد للحرارة", "لأن التفاعل ماس للحرارة بشدة", "لأن التفاعل سريع", "لأن المواد باردة"],
        correct: 1
    },
    {
        question: "لماذا عملية كسر الروابط الكيميائية ماسة للحرارة؟",
        answers: ["لأنها سهلة", "لأنها تحتاج لامتصاص طاقة", "لأنها تطلق طاقة", "لأنها سريعة"],
        correct: 1
    },
    {
        question: "لماذا عملية تكوين الروابط الجديدة طاردة للحرارة؟",
        answers: ["لأنها صعبة", "لأنها تحتاج طاقة", "لأنها تصاحبها انطلاق طاقة", "لأنها بطيئة"],
        correct: 2
    },
    {
        question: "لماذا تحقق التفاعلات الكيميائية قانون بقاء الطاقة؟",
        answers: ["لأنها عشوائية", "لأن الطاقة تتحول من صورة لأخرى", "لأن الطاقة تفنى", "لأن الطاقة تستحدث"],
        correct: 1
    },
    {
        question: "لماذا يُضاف إيثان ثيول للغاز الطبيعي؟",
        answers: ["للرائحة الجميلة", "لاكتشاف التسرب", "لللون", "للحرارة"],
        correct: 1
    },
    {
        question: "لماذا تُستخدم شموع الاحتراق في السيارات؟",
        answers: ["للإضاءة", "لتوليد شرارة لبدء الاحتراق", "للصوت", "للبرودة"],
        correct: 1
    },
    {
        question: "لماذا يُستخدم الماء في إطفاء الحرائق؟",
        answers: ["للرائحة", "لللون", "لارتفاع حرارته النوعية", "للرخص"],
        correct: 2
    },
    {
        question: "لماذا يُمنع إطفاء حرائق الصوديوم بالماء؟",
        answers: ["لأنه مكلف", "لأن التفاعل طارد ويشعل الهيدروجين", "لأنه بطيء", "لأنه لا يوجد ماء"],
        correct: 1
    },
    {
        question: "لماذا لا يُستخدم الماء في إطفاء حرائق البترول؟",
        answers: ["لأنه غالي", "لأن البترول يطفو ويظل مشتعلاً", "لأنه بطيء", "لأنه يزيد الحريق"],
        correct: 1
    },
    {
        question: "لماذا يُفضل حفظ الطعام في أكياس مفرغة من الهواء؟",
        answers: ["للشكل", "للوزن", "لتقليل الأكسجين وبطء الأكسدة", "للرائحة"],
        correct: 2
    },
    {
        question: "لماذا يقوم أكسيد النحاس بدور العامل المؤكسد؟",
        answers: ["لأنه أزرق", "لأنه يمنح الأكسجين", "لأنه ينتزع الأكسجين", "لأنه أبيض"],
        correct: 1
    },
    // أسئلة ماذا يحدث
    {
        question: "عند تدليك اليدين بغسول مطهر، ماذا نشعر؟",
        answers: ["بدفء", "ببرودة", "بلا شيء", "بوخز"],
        correct: 1
    },
    {
        question: "عند ذوبان هيدروكسيد الصوديوم في الماء، ماذا يحدث للحرارة؟",
        answers: ["تنخفض", "ترتفع", "لا تتغير", "تتذبذب"],
        correct: 1
    },
    {
        question: "عند ذوبان نترات الأمونيوم في الماء، ماذا يحدث للحرارة؟",
        answers: ["ترتفع", "تنخفض", "لا تتغير", "تتذبذب"],
        correct: 1
    },
    {
        question: "عند تسخين كبريتات النحاس المتهدرة، ماذا يحدث للونها؟",
        answers: ["يظل أزرق", "يتحول لأبيض", "يصبح أحمر", "يصبح أسود"],
        correct: 1
    },
    {
        question: "عند إضافة ماء لكلوريد الكوبالت اللامائي، ماذا يحدث؟",
        answers: ["يصبح أزرق", "يصبح وردي", "يصبح أبيض", "لا يتغير"],
        correct: 1
    },
    {
        question: "عند وضع ماغنسيوم في حمض هيدروكلوريك، ماذا يصعد؟",
        answers: ["الأكسجين", "النيتروجين", "الهيدروجين", "ثاني أكسيد الكربون"],
        correct: 2
    },
    {
        question: "عند وضع ناقوس زجاجي فوق شمعة، لماذا تنطفئ؟",
        answers: ["للحرارة", "للضوء", "لاستهلاك الأكسجين", "للضغط"],
        correct: 2
    },
    {
        question: "عند تسخين مسحوق النحاس في الهواء، ماذا يتكون؟",
        answers: ["نحاس نقي", "أكسيد النحاس", "كبريتات النحاس", "كلوريد النحاس"],
        correct: 1
    },
    {
        question: "عند إمرار الهيدروجين على أكسيد النحاس، ماذا يتكون؟",
        answers: ["أكسيد النحاس", "نحاس وماء", "كبريتات النحاس", "كلوريد النحاس"],
        correct: 1
    },
    // أسئلة اذكر أهمية
    {
        question: "ما أهمية دورة التبريد في الثلاجة؟",
        answers: ["للإضاءة", "للتبريد وحفظ الطعام", "للصوت", "للشكل"],
        correct: 1
    },
    {
        question: "ما أهمية أكواب البولي استيرين في التجارب؟",
        answers: ["للجمال", "للعزل الحراري ودقة القياس", "للسرعة", "للرخص"],
        correct: 1
    },
    {
        question: "ما أهمية كمادات الضغط الباردة؟",
        answers: ["لللون", "لتخفيف التورم", "للرائحة", "للسرعة"],
        correct: 1
    },
    {
        question: "ما أهمية كمادات الضغط الساخنة؟",
        answers: ["للبرودة", "لتخفيف آلام العضلات", "للرائحة", "للشكل"],
        correct: 1
    },
    {
        question: "ما أهمية تفاعل الترميت؟",
        answers: ["للطبخ", "لحام السكك الحديدية", "للإضاءة", "للصوت"],
        correct: 1
    },
    {
        question: "ما أهمية العبوات ذاتية التسخين؟",
        answers: ["للبرودة", "لتسخين الطعام والشراب", "للإضاءة", "للصوت"],
        correct: 1
    },
    {
        question: "ما أهمية الوسائد الهوائية؟",
        answers: ["للزينة", "لحماية الركاب في الاصطدام", "للإضاءة", "للصوت"],
        correct: 1
    },
    {
        question: "ما أهمية إيثان ثيول في الغاز؟",
        answers: ["لللون", "لاكتشاف التسرب", "للحرارة", "للرائحة الجميلة"],
        correct: 1
    },
    {
        question: "ما أهمية شموع الاحتراق في السيارات؟",
        answers: ["للإضاءة", "لبدء احتراق الوقود", "للصوت", "للبرودة"],
        correct: 1
    },
    {
        question: "ما أهمية لهب الأكسي أسيتيلين؟",
        answers: ["للطبخ", "لقطع ولحام المعادن", "للإضاءة", "للصوت"],
        correct: 1
    }
];

let currentQuestion = null;

function canUseBonusButtons() {
    if (!gameState.gameActive) return false;
    if (gameState.bombPlaced) return false;
    if (gameState.gameMode === 'pvc' && gameState.currentPlayer === 2) return false;
    if (isCurrentPlayerFrozen()) return false;
    return true;
}

let lastGameMode = null;
let confettiIntervalId = null;

function stopConfetti() {
    if (confettiIntervalId) {
        clearInterval(confettiIntervalId);
        confettiIntervalId = null;
    }
    const confetti = document.getElementById('confetti');
    if (confetti) confetti.innerHTML = '';
}

function startConfetti() {
    stopConfetti();
    const confetti = document.getElementById('confetti');
    if (!confetti) return;

    const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#ffd700', '#a29bfe'];
    const spawn = () => {
        const piece = document.createElement('span');
        piece.style.left = `${Math.random() * 100}%`;
        piece.style.background = colors[Math.floor(Math.random() * colors.length)];
        piece.style.animationDuration = `${1.1 + Math.random() * 1.2}s`;
        piece.style.transform = `rotate(${Math.random() * 360}deg)`;
        confetti.appendChild(piece);
        setTimeout(() => {
            if (piece.parentNode) piece.parentNode.removeChild(piece);
        }, 2600);
    };

    for (let i = 0; i < 18; i++) spawn();
    confettiIntervalId = setInterval(spawn, 120);
}

function showWinCelebration(winnerText) {
    const winModal = document.getElementById('winModal');
    const winText = document.getElementById('winText');
    if (!winModal || !winText) return;

    winText.textContent = winnerText;
    winModal.style.display = 'flex';
    startConfetti();

    // Simple win jingle
    playTone({ frequency: 660, durationMs: 120, type: 'sine', volume: 0.05 });
    setTimeout(() => playTone({ frequency: 880, durationMs: 140, type: 'sine', volume: 0.05 }), 120);
    setTimeout(() => playTone({ frequency: 990, durationMs: 160, type: 'sine', volume: 0.05 }), 260);
}

function hideWinCelebration() {
    const winModal = document.getElementById('winModal');
    if (winModal) winModal.style.display = 'none';
    stopConfetti();
}

function restartSameMode() {
    hideWinCelebration();
    if (!lastGameMode) {
        resetGame();
        return;
    }
    startGameMode(lastGameMode);
}

let audioCtx = null;

function ensureAudioContext() {
    if (!gameState.soundEnabled) return null;
    if (!audioCtx) {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (!Ctx) return null;
        audioCtx = new Ctx();
    }
    if (audioCtx.state === 'suspended') {
        audioCtx.resume().catch(() => {});
    }
    return audioCtx;
}

function playTone({ frequency = 440, durationMs = 120, type = 'sine', volume = 0.06 } = {}) {
    const ctx = ensureAudioContext();
    if (!ctx) return;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.value = frequency;
    gain.gain.value = volume;

    osc.connect(gain);
    gain.connect(ctx.destination);

    const now = ctx.currentTime;
    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + durationMs / 1000);
    osc.start(now);
    osc.stop(now + durationMs / 1000);
}

function playNoiseBurst({ durationMs = 180, volume = 0.08 } = {}) {
    const ctx = ensureAudioContext();
    if (!ctx) return;

    const bufferSize = Math.max(1, Math.floor(ctx.sampleRate * (durationMs / 1000)));
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
    }

    const source = ctx.createBufferSource();
    source.buffer = buffer;
    const gain = ctx.createGain();
    gain.gain.value = volume;
    source.connect(gain);
    gain.connect(ctx.destination);
    source.start();
}

function playSound(name) {
    if (!gameState.soundEnabled) return;
    switch (name) {
        case 'move':
            playTone({ frequency: 520, durationMs: 60, type: 'square', volume: 0.03 });
            break;
        case 'correct':
            playTone({ frequency: 660, durationMs: 90, type: 'sine', volume: 0.05 });
            setTimeout(() => playTone({ frequency: 880, durationMs: 120, type: 'sine', volume: 0.05 }), 70);
            break;
        case 'wrong':
            playTone({ frequency: 220, durationMs: 160, type: 'sawtooth', volume: 0.06 });
            break;
        case 'bombPlace':
            playTone({ frequency: 300, durationMs: 80, type: 'triangle', volume: 0.05 });
            break;
        case 'bombTrigger':
            playTone({ frequency: 180, durationMs: 120, type: 'square', volume: 0.06 });
            break;
        case 'explosion':
            playNoiseBurst({ durationMs: 220, volume: 0.08 });
            break;
        case 'powerUp':
            playTone({ frequency: 740, durationMs: 80, type: 'triangle', volume: 0.05 });
            break;
        case 'freeze':
            playTone({ frequency: 260, durationMs: 140, type: 'sine', volume: 0.05 });
            break;
        case 'unfreeze':
            playTone({ frequency: 900, durationMs: 120, type: 'sine', volume: 0.05 });
            break;
        default:
            break;
    }
}

function startBonusQuiz(type) {
    if (!canUseBonusButtons()) {
        showMessage('لا يمكن استخدام أسئلة المكافأة الآن', 'info');
        return;
    }

    if (!gameState.bonusCooldowns) gameState.bonusCooldowns = { gift: 0, boost: 0 };
    const now = Date.now();
    const cooldownMs = type === 'gift' ? 15000 : 12000;
    const last = gameState.bonusCooldowns[type] || 0;
    const remaining = cooldownMs - (now - last);
    if (remaining > 0) {
        showMessage(`انتظر قليلاً قبل إعادة الاستخدام (${Math.ceil(remaining / 1000)} ث)`, 'info');
        return;
    }

    gameState.bonusCooldowns[type] = now;
    gameState.quizContext = `bonus:${type}`;

    currentQuestion = quizQuestions[Math.floor(Math.random() * quizQuestions.length)];
    const modal = document.getElementById('quizModal');
    const questionText = document.getElementById('questionText');
    const answersContainer = document.getElementById('answersContainer');

    const title = type === 'gift' ? 'سؤال هدية 🎁' : 'تعزيز نقاط ✨';
    questionText.textContent = `${title}\n${currentQuestion.question}`;
    answersContainer.innerHTML = '';

    currentQuestion.answers.forEach((answer, index) => {
        const button = document.createElement('button');
        button.className = 'answer-btn';
        button.textContent = answer;
        button.onclick = () => checkAnswer(index);
        answersContainer.appendChild(button);
    });

    modal.style.display = 'flex';
}

function isCurrentPlayerFrozen() {
    return (gameState.currentPlayer === 1 && gameState.player1Frozen) ||
        (gameState.currentPlayer === 2 && gameState.player2Frozen);
}

function getCurrentPlayerUnfreezeAttemptsLeft() {
    return gameState.currentPlayer === 1
        ? gameState.player1UnfreezeAttemptsLeft
        : gameState.player2UnfreezeAttemptsLeft;
}

function decrementCurrentPlayerUnfreezeAttempts() {
    if (gameState.currentPlayer === 1) {
        gameState.player1UnfreezeAttemptsLeft = Math.max(0, gameState.player1UnfreezeAttemptsLeft - 1);
    } else {
        gameState.player2UnfreezeAttemptsLeft = Math.max(0, gameState.player2UnfreezeAttemptsLeft - 1);
    }
}

function resetUnfreezeAttemptsForPlayer(player) {
    if (player === 1) {
        gameState.player1UnfreezeAttemptsLeft = 3;
    } else {
        gameState.player2UnfreezeAttemptsLeft = 3;
    }
}

function unfreezeCurrentPlayer() {
    if (gameState.currentPlayer === 1) {
        gameState.player1Frozen = false;
        resetUnfreezeAttemptsForPlayer(1);
    } else {
        gameState.player2Frozen = false;
        resetUnfreezeAttemptsForPlayer(2);
    }
    playSound('unfreeze');
    updatePlayerPositions();
}

function startUnfreezeQuiz() {
    if (!isCurrentPlayerFrozen()) return;
    if (getCurrentPlayerUnfreezeAttemptsLeft() <= 0) return;

    gameState.quizContext = 'unfreeze';
    currentQuestion = quizQuestions[Math.floor(Math.random() * quizQuestions.length)];

    const modal = document.getElementById('quizModal');
    const questionText = document.getElementById('questionText');
    const answersContainer = document.getElementById('answersContainer');

    questionText.textContent = `لفك التجميد ❄️ (محاولات متبقية: ${getCurrentPlayerUnfreezeAttemptsLeft()})\n${currentQuestion.question}`;
    answersContainer.innerHTML = '';

    currentQuestion.answers.forEach((answer, index) => {
        const button = document.createElement('button');
        button.className = 'answer-btn';
        button.textContent = answer;
        button.onclick = () => checkAnswer(index);
        answersContainer.appendChild(button);
    });

    modal.style.display = 'flex';
}

// Initialize the game board
function initializeBoard() {
    const boardElement = document.getElementById('gameBoard');
    boardElement.innerHTML = '';
    gameState.board = [];
    gameState.powerUps = [];
    gameState.turnCount = 0;

    for (let y = 0; y < 10; y++) {
        gameState.board[y] = [];
        for (let x = 0; x < 10; x++) {
            const cell = document.createElement('div');
            cell.className = 'cell';
            cell.dataset.x = x;
            cell.dataset.y = y;
            
            // Add walls at specific positions
            if ((x === 2 || x === 7) && (y === 2 || y === 7)) {
                cell.classList.add('wall');
                gameState.board[y][x] = 'wall';
            } else {
                gameState.board[y][x] = 'empty';
                cell.addEventListener('click', handleCellClick);
            }
            
            boardElement.appendChild(cell);
        }
    }

    // Place players
    updatePlayerPositions();
    
    // Start spawning power-ups
    startPowerUpSpawning();
}

// Power-up system
function startPowerUpSpawning() {
    setInterval(() => {
        if (gameState.gameActive && gameState.powerUps.length < 3) {
            spawnPowerUp();
        }
    }, 8000); // Spawn power-up every 8 seconds
}

function spawnPowerUp() {
    const types = ['shield', 'freeze', 'points', 'extraLife'];
    const type = types[Math.floor(Math.random() * types.length)];
    
    let x, y;
    do {
        x = Math.floor(Math.random() * 10);
        y = Math.floor(Math.random() * 10);
    } while (
        gameState.board[y][x] !== 'empty' || 
        (x === gameState.player1Pos.x && y === gameState.player1Pos.y) ||
        (x === gameState.player2Pos.x && y === gameState.player2Pos.y)
    );
    
    const powerUp = { x, y, type };
    gameState.powerUps.push(powerUp);
    
    const cell = document.querySelector(`[data-x="${x}"][data-y="${y}"]`);
    cell.classList.add('power-up');
    
    // Add icon based on type
    const icons = {
        shield: '🛡️',
        freeze: '❄️',
        points: '⭐',
        extraLife: '❤️'
    };
    cell.textContent = icons[type];
}

function collectPowerUp(x, y, player) {
    const powerUpIndex = gameState.powerUps.findIndex(p => p.x === x && p.y === y);
    if (powerUpIndex === -1) return;
    
    const powerUp = gameState.powerUps[powerUpIndex];
    gameState.powerUps.splice(powerUpIndex, 1);

    playSound('powerUp');
    
    const cell = document.querySelector(`[data-x="${x}"][data-y="${y}"]`);
    cell.classList.remove('power-up');
    cell.textContent = '';
    
    // Apply power-up effect
    switch (powerUp.type) {
        case 'shield':
            if (player === 1) {
                gameState.player1Shield = true;
                showMessage('اللاعب 1 حصل على درع واقي! 🛡️', 'success');
            } else {
                gameState.player2Shield = true;
                showMessage('الكمبيوتر حصل على درع واقي! 🛡️', 'success');
            }
            break;
        case 'freeze':
            const otherPlayer = player === 1 ? 2 : 1;
            if (otherPlayer === 1) {
                gameState.player1Frozen = true;
                resetUnfreezeAttemptsForPlayer(1);
                playSound('freeze');
                showMessage('اللاعب 1 تجمد! ❄️ (لفك التجميد: حل سؤال)', 'info');
                updatePlayerPositions();
            } else {
                gameState.player2Frozen = true;
                resetUnfreezeAttemptsForPlayer(2);
                playSound('freeze');
                showMessage('الكمبيوتر تجمد! ❄️ (لفك التجميد: حل سؤال)', 'info');
                updatePlayerPositions();
            }
            break;
        case 'points':
            if (player === 1) {
                gameState.player1Score += 20;
                showMessage('اللاعب 1 حصل على 20 نقطة إضافية! ⭐', 'success');
            } else {
                gameState.player2Score += 20;
                showMessage('الكمبيوتر حصل على 20 نقطة إضافية! ⭐', 'success');
            }
            updateScores();
            break;
        case 'extraLife':
            if (player === 1) {
                gameState.player1Lives++;
                showMessage('اللاعب 1 حصل على حياة إضافية! ❤️', 'success');
            } else {
                gameState.player2Lives++;
                showMessage('الكمبيوتر حصل على حياة إضافية! ❤️', 'success');
            }
            updateLives();
            break;
    }
}

// Update player positions on the board
function updatePlayerPositions() {
    // Clear previous player positions
    document.querySelectorAll('.cell.player1, .cell.player2').forEach(cell => {
        cell.classList.remove('player1', 'player2');
        if (!cell.classList.contains('power-up')) {
            cell.textContent = '';
        }
    });

    // Place player 1
    const player1Cell = document.querySelector(`[data-x="${gameState.player1Pos.x}"][data-y="${gameState.player1Pos.y}"]`);
    if (player1Cell) {
        player1Cell.classList.add('player1');
        if (gameState.player1Shield) {
            player1Cell.textContent = '🛡️';
        } else if (gameState.player1Frozen) {
            player1Cell.textContent = '🧊';
        } else {
            player1Cell.textContent = '👤';
        }
        
        // Check for power-up collection
        const powerUp = gameState.powerUps.find(p => p.x === gameState.player1Pos.x && p.y === gameState.player1Pos.y);
        if (powerUp) {
            collectPowerUp(gameState.player1Pos.x, gameState.player1Pos.y, 1);
        }
    }

    // Place player 2
    const player2Cell = document.querySelector(`[data-x="${gameState.player2Pos.x}"][data-y="${gameState.player2Pos.y}"]`);
    if (player2Cell) {
        player2Cell.classList.add('player2');
        if (gameState.player2Shield) {
            player2Cell.textContent = '🛡️';
        } else if (gameState.player2Frozen) {
            player2Cell.textContent = '🧊';
        } else {
            player2Cell.textContent = '👥';
        }
        
        // Check for power-up collection
        const powerUp = gameState.powerUps.find(p => p.x === gameState.player2Pos.x && p.y === gameState.player2Pos.y);
        if (powerUp) {
            collectPowerUp(gameState.player2Pos.x, gameState.player2Pos.y, 2);
        }
    }
}

// Handle cell click
function handleCellClick(event) {
    if (!gameState.gameActive) return;
    
    // Check if clicking on hidden bomb
    if (gameState.bombPlaced && gameState.currentBomb && gameState.currentBomb.hidden) {
        const cell = event.target;
        const x = parseInt(cell.dataset.x);
        const y = parseInt(cell.dataset.y);
        
        if (x === gameState.currentBomb.x && y === gameState.currentBomb.y) {
            // Bomb exploded! Current player triggered it
            playSound('bombTrigger');
            showMessage('لقد فجرت القنبلة الخفية! 💥', 'error');
            explodeBomb();
            return;
        }
    }
    
    // If a bomb is already placed, allow movement but block placing a new bomb.
    
    // Only allow human player control
    if (gameState.gameMode === 'pvc' && gameState.currentPlayer === 2) return;
    
    // If frozen, the only action is answering an unfreeze quiz
    if (isCurrentPlayerFrozen()) {
        startUnfreezeQuiz();
        return;
    }

    const cell = event.target;
    const x = parseInt(cell.dataset.x);
    const y = parseInt(cell.dataset.y);

    // Check if it's a valid move for current player
    const currentPos = gameState.currentPlayer === 1 ? gameState.player1Pos : gameState.player2Pos;
    
    // Check if cell is adjacent to current player position
    const isAdjacent = Math.abs(x - currentPos.x) <= 1 && Math.abs(y - currentPos.y) <= 1;
    
    if (!isAdjacent) {
        showMessage('يمكنك التحرك فقط للخلايا المجاورة!', 'error');
        return;
    }

    // Check if cell is not a wall and not occupied by the other player
    if (gameState.board[y][x] === 'wall' || 
        (gameState.currentPlayer === 1 && x === gameState.player2Pos.x && y === gameState.player2Pos.y) ||
        (gameState.currentPlayer === 2 && x === gameState.player1Pos.x && y === gameState.player1Pos.y)) {
        showMessage('لا يمكن التحرك إلى هذه الخلية!', 'error');
        return;
    }

    // Move player
    if (gameState.currentPlayer === 1) {
        gameState.player1Pos = { x, y };
    } else {
        gameState.player2Pos = { x, y };
    }

    playSound('move');

    updatePlayerPositions();
    
    // After moving, allow placing bomb
    gameState.selectedCell = { x, y };
    showMessage('اختر مكان القنبلة أو انقر على زر القنبلة', 'info');
}

// Show quiz modal
function showQuiz() {
    if (!gameState.selectedCell) {
        showMessage('اختر خلية أولاً!', 'error');
        return;
    }

    if (gameState.bombPlaced) {
        showMessage('هناك قنبلة موجودة بالفعل! حرّك لاعبك أو حاول اكتشاف القنبلة الخفية', 'info');
        return;
    }
    
    // Only allow human player to trigger quiz
    if (gameState.gameMode === 'pvc' && gameState.currentPlayer === 2) return;

    // If frozen, force unfreeze quiz instead of bomb quiz
    if (isCurrentPlayerFrozen()) {
        startUnfreezeQuiz();
        return;
    }

    gameState.quizContext = 'bomb';

    currentQuestion = quizQuestions[Math.floor(Math.random() * quizQuestions.length)];
    
    const modal = document.getElementById('quizModal');
    const questionText = document.getElementById('questionText');
    const answersContainer = document.getElementById('answersContainer');
    
    questionText.textContent = currentQuestion.question;
    answersContainer.innerHTML = '';
    
    currentQuestion.answers.forEach((answer, index) => {
        const button = document.createElement('button');
        button.className = 'answer-btn';
        button.textContent = answer;
        button.onclick = () => checkAnswer(index);
        answersContainer.appendChild(button);
    });
    
    modal.style.display = 'flex';
}

// Check answer
function checkAnswer(answerIndex) {
    const buttons = document.querySelectorAll('.answer-btn');
    const correct = answerIndex === currentQuestion.correct;
    
    buttons.forEach((btn, index) => {
        btn.disabled = true;
        if (index === currentQuestion.correct) {
            btn.classList.add('correct');
        } else if (index === answerIndex && !correct) {
            btn.classList.add('incorrect');
        }
    });
    
    setTimeout(() => {
        if (typeof gameState.quizContext === 'string' && gameState.quizContext.startsWith('bonus:')) {
            const bonusType = gameState.quizContext.split(':')[1];
            document.getElementById('quizModal').style.display = 'none';

            if (correct) {
                playSound('correct');
                if (bonusType === 'boost') {
                    if (gameState.currentPlayer === 1) {
                        gameState.player1Score += 25;
                    } else {
                        gameState.player2Score += 25;
                    }
                    updateScores();
                    showMessage('إجابة صحيحة! +25 نقطة ✨', 'success');
                    return;
                }

                const roll = Math.random();
                if (roll < 0.34) {
                    if (gameState.currentPlayer === 1) {
                        gameState.player1Shield = true;
                    } else {
                        gameState.player2Shield = true;
                    }
                    updatePlayerPositions();
                    showMessage('إجابة صحيحة! حصلت على درع 🛡️', 'success');
                    return;
                }

                if (roll < 0.67) {
                    if (gameState.currentPlayer === 1) {
                        gameState.player1Lives++;
                    } else {
                        gameState.player2Lives++;
                    }
                    updateLives();
                    showMessage('إجابة صحيحة! حصلت على حياة إضافية ❤️', 'success');
                    return;
                }

                if (gameState.currentPlayer === 1) {
                    gameState.player1Score += 30;
                } else {
                    gameState.player2Score += 30;
                }
                updateScores();
                showMessage('إجابة صحيحة! +30 نقطة 🎁', 'success');
                return;
            }

            playSound('wrong');
            showMessage('إجابة خاطئة! لا توجد مكافأة', 'error');
            return;
        }

        if (gameState.quizContext === 'unfreeze') {
            if (correct) {
                document.getElementById('quizModal').style.display = 'none';
                playSound('correct');
                unfreezeCurrentPlayer();
                showMessage('إجابة صحيحة! تم فك التجميد ✅', 'success');
                return;
            }

            playSound('wrong');

            decrementCurrentPlayerUnfreezeAttempts();
            const left = getCurrentPlayerUnfreezeAttemptsLeft();

            if (left > 0) {
                // Allow another attempt on the same question
                buttons.forEach((btn) => {
                    btn.disabled = false;
                    btn.classList.remove('correct', 'incorrect');
                });
                const questionText = document.getElementById('questionText');
                questionText.textContent = `لفك التجميد ❄️ (محاولات متبقية: ${left})\n${currentQuestion.question}`;
                showMessage(`إجابة خاطئة! حاول مرة أخرى (متبقي ${left})`, 'error');
                return;
            }

            // No attempts left -> lose turn and stay frozen
            document.getElementById('quizModal').style.display = 'none';
            showMessage('انتهت المحاولات! خسرت دورك وبقيت متجمداً ❄️', 'error');
            switchTurn();
            return;
        }

        // bomb context
        document.getElementById('quizModal').style.display = 'none';
        
        if (correct) {
            // Correct answer - place bomb
            playSound('correct');
            placeBomb();
            gameState.currentPlayer === 1 ? gameState.player1Score += 10 : gameState.player2Score += 10;
            updateScores();
            showMessage('إجابة صحيحة! تم وضع القنبلة', 'success');
        } else {
            // Wrong answer - bomb explodes on current player
            playSound('wrong');
            bombExplodesOnPlayer();
            showMessage('إجابة خاطئة! انفجرت القنبلة عليك', 'error');
        }
        
        // Switch turns
        switchTurn();
    }, 2000);
}

// Place bomb
function placeBomb() {
    if (!gameState.selectedCell) return;
    
    const { x, y } = gameState.selectedCell;
    const cell = document.querySelector(`[data-x="${x}"][data-y="${y}"]`);
    
    // Hide bomb from opponent - only show to current player
    playSound('bombPlace');
    cell.classList.add('hidden-bomb');
    if (gameState.currentPlayer === 1) {
        cell.textContent = '💣'; // Show to player 1 only
    } else {
        cell.textContent = ''; // Hide from player 1
    }
    
    gameState.bombPlaced = true;
    gameState.currentBomb = { x, y, hidden: true };
    
    // Don't auto-explode - wait for opponent to click
    showMessage('تم وضع قنبلة خفية! انتظر الخصم', 'info');
}

// Explode bomb
function explodeBomb() {
    if (!gameState.currentBomb) return;

    playSound('explosion');
    
    const { x, y, hidden } = gameState.currentBomb;
    const cell = document.querySelector(`[data-x="${x}"][data-y="${y}"]`);
    
    cell.classList.remove('bomb', 'hidden-bomb');
    cell.classList.add('explosion');
    cell.textContent = '💥';
    
    // Check if explosion hits players
    const explosionRadius = 1;
    let hitPlayer1 = false;
    let hitPlayer2 = false;
    
    for (let dy = -explosionRadius; dy <= explosionRadius; dy++) {
        for (let dx = -explosionRadius; dx <= explosionRadius; dx++) {
            const checkX = x + dx;
            const checkY = y + dy;
            
            if (checkX >= 0 && checkX < 10 && checkY >= 0 && checkY < 10) {
                if (checkX === gameState.player1Pos.x && checkY === gameState.player1Pos.y) {
                    hitPlayer1 = true;
                }
                if (checkX === gameState.player2Pos.x && checkY === gameState.player2Pos.y) {
                    hitPlayer2 = true;
                }
            }
        }
    }
    
    // Determine who triggered the bomb (if hidden)
    let triggerPlayer = null;
    if (hidden) {
        triggerPlayer = gameState.currentPlayer === 1 ? 2 : 1;
        if (triggerPlayer === 1) {
            showMessage('اللاعب 1 فجر القنبلة الخفية! 💥', 'error');
        } else {
            showMessage('الكمبيوتر فجر القنبلة الخفية! 💥', 'error');
        }
    }
    
    // Apply damage with shield protection
    if (hitPlayer1) {
        if (gameState.player1Shield) {
            gameState.player1Shield = false;
            showMessage('اللاعب 1 حماه الدرع الواقي! 🛡️', 'success');
            updatePlayerPositions(); // Update to show normal icon
        } else {
            gameState.player1Lives--;
            if (hidden && triggerPlayer === 1) {
                showMessage('اللاعب 1 فجر قنبله بنفسه! 😵', 'error');
            } else {
                showMessage('اللاعب 1 تعرض للانفجار!', 'error');
            }
        }
    }
    if (hitPlayer2) {
        if (gameState.player2Shield) {
            gameState.player2Shield = false;
            showMessage('الكمبيوتر حماه الدرع الواقي! 🛡️', 'success');
            updatePlayerPositions(); // Update to show normal icon
        } else {
            gameState.player2Lives--;
            if (hidden && triggerPlayer === 2) {
                showMessage('الكمبيوتر فجر قنبله بنفسه! 😵', 'error');
            } else {
                showMessage('الكمبيوتر تعرض للانفجار!', 'error');
            }
        }
    }
    
    updateLives();
    
    // Clear explosion after animation
    setTimeout(() => {
        cell.classList.remove('explosion');
        cell.textContent = '';
        gameState.bombPlaced = false;
        gameState.currentBomb = null;
        gameState.selectedCell = null;
        
        checkGameOver();
    }, 500);
}

// Bomb explodes on player (wrong answer)
function bombExplodesOnPlayer() {
    const currentPos = gameState.currentPlayer === 1 ? gameState.player1Pos : gameState.player2Pos;
    const cell = document.querySelector(`[data-x="${currentPos.x}"][data-y="${currentPos.y}"]`);
    
    cell.classList.add('explosion');
    cell.textContent = '💥';
    
    if (gameState.currentPlayer === 1) {
        gameState.player1Lives--;
    } else {
        gameState.player2Lives--;
    }
    
    updateLives();
    
    setTimeout(() => {
        cell.classList.remove('explosion');
        if (gameState.currentPlayer === 1) {
            cell.textContent = '👤';
        } else {
            cell.textContent = '👥';
        }
        
        checkGameOver();
    }, 500);
}

// Switch turns
function switchTurn() {
    gameState.currentPlayer = gameState.currentPlayer === 1 ? 2 : 1;
    
    if (gameState.gameMode === 'pvc') {
        const playerName = gameState.currentPlayer === 1 ? 'اللاعب 1' : 'الكمبيوتر';
        document.getElementById('currentPlayer').textContent = playerName;
        
        // If it's computer's turn, make computer move
        if (gameState.currentPlayer === 2 && gameState.gameActive) {
            setTimeout(() => {
                computerMove();
            }, 300);
        }
    } else {
        document.getElementById('currentPlayer').textContent = `اللاعب ${gameState.currentPlayer}`;
    }
}

// Update scores
function updateScores() {
    document.getElementById('score1').textContent = gameState.player1Score;
    document.getElementById('score2').textContent = gameState.player2Score;
}

// Update lives
function updateLives() {
    document.getElementById('lives1').textContent = gameState.player1Lives;
    document.getElementById('lives2').textContent = gameState.player2Lives;
}

// Show message
function showMessage(message, type) {
    const messageElement = document.getElementById('gameMessage');
    messageElement.textContent = message;
    messageElement.className = `game-message ${type}`;
    messageElement.style.display = 'block';
    
    setTimeout(() => {
        messageElement.style.display = 'none';
    }, 3000);
}

// Check game over
function checkGameOver() {
    if (gameState.player1Lives <= 0) {
        gameState.gameActive = false;
        const winner = gameState.gameMode === 'pvc' ? 'الكمبيوتر' : 'اللاعب 2';
        showWinCelebration(`${winner} فاز! 🎉`);
    } else if (gameState.player2Lives <= 0) {
        gameState.gameActive = false;
        showWinCelebration('اللاعب 1 فاز! 🎉');
    }
}

// Start game mode
function startGameMode(mode) {
    lastGameMode = mode;
    gameState.gameMode = mode;
    
    // Hide mode selection and show game elements
    document.getElementById('modeSelection').style.display = 'none';
    document.getElementById('gameInfo').style.display = 'flex';
    document.getElementById('gameControls').style.display = 'flex';
    
    // Update player 2 name if vs computer
    if (mode === 'pvc') {
        document.getElementById('player2Name').textContent = 'الكمبيوتر';
    } else {
        document.getElementById('player2Name').textContent = 'اللاعب 2';
    }
    
    // Reset game state
    gameState = {
        board: [],
        currentPlayer: 1,
        player1Pos: { x: 0, y: 0 },
        player2Pos: { x: 9, y: 9 },
        player1Score: 0,
        player2Score: 0,
        player1Lives: 3,
        player2Lives: 3,
        gameActive: true,
        bombPlaced: false,
        currentBomb: null,
        selectedCell: null,
        gameMode: mode,
        isComputerTurn: false,
        powerUps: [],
        player1Shield: false,
        player2Shield: false,
        player1Frozen: false,
        player2Frozen: false,
        turnCount: 0,
        quizContext: 'bomb',
        player1UnfreezeAttemptsLeft: 3,
        player2UnfreezeAttemptsLeft: 3,
        soundEnabled: true
    };
    
    initializeBoard();
    updateScores();
    updateLives();
    document.getElementById('currentPlayer').textContent = 'اللاعب 1';
    showMessage('اللعبة بدأت! اللاعب 1 يبدأ', 'success');
}

// Computer AI functions
function computerMove() {
    if (!gameState.gameActive || gameState.currentPlayer !== 2 || gameState.gameMode !== 'pvc') return;
    
    gameState.isComputerTurn = true;
    
    // Check if computer is frozen -> try to unfreeze with up to 3 attempts
    if (gameState.player2Frozen) {
        const attemptUnfreeze = () => {
            if (!gameState.player2Frozen) return;

            if (gameState.player2UnfreezeAttemptsLeft <= 0) {
                showMessage('الكمبيوتر فشل في فك التجميد وخسر دوره ❄️', 'error');
                switchTurn();
                gameState.isComputerTurn = false;
                return;
            }

            // 60% chance per attempt
            const correct = Math.random() < 0.6;
            if (correct) {
                gameState.player2Frozen = false;
                resetUnfreezeAttemptsForPlayer(2);
                updatePlayerPositions();
                showMessage('الكمبيوتر فك التجميد ✅', 'success');
                // Continue normal move after unfreezing
                setTimeout(() => {
                    computerMove();
                }, 400);
                return;
            }

            gameState.player2UnfreezeAttemptsLeft = Math.max(0, gameState.player2UnfreezeAttemptsLeft - 1);
            showMessage(`الكمبيوتر أخطأ في سؤال فك التجميد (متبقي ${gameState.player2UnfreezeAttemptsLeft})`, 'info');
            setTimeout(attemptUnfreeze, 600);
        };

        showMessage('الكمبيوتر يحاول فك التجميد بسؤال... ❄️', 'info');
        setTimeout(attemptUnfreeze, 700);
        return;
    }
    
    // Smart AI: prioritize power-ups + move toward player 1
    setTimeout(() => {
        const possibleMoves = [];
        const currentPos = gameState.player2Pos;
        const targetPos = gameState.player1Pos;

        const dist = (a, b) => Math.abs(a.x - b.x) + Math.abs(a.y - b.y);

        // Check all adjacent cells
        for (let dy = -1; dy <= 1; dy++) {
            for (let dx = -1; dx <= 1; dx++) {
                if (dx === 0 && dy === 0) continue;

                const newX = currentPos.x + dx;
                const newY = currentPos.y + dy;

                // Check if move is valid
                if (newX < 0 || newX >= 10 || newY < 0 || newY >= 10) continue;
                if (gameState.board[newY][newX] === 'wall') continue;
                if (newX === targetPos.x && newY === targetPos.y) continue;

                const candidate = { x: newX, y: newY };
                const powerUp = gameState.powerUps.find(p => p.x === newX && p.y === newY);
                const towardPlayerScore = 10 - dist(candidate, targetPos);
                const powerUpScore = powerUp ? 12 : 0;
                const randomScore = Math.random();

                // total score
                const score = powerUpScore + towardPlayerScore + randomScore;
                possibleMoves.push({ x: newX, y: newY, score });
            }
        }

        if (possibleMoves.length > 0) {
            possibleMoves.sort((a, b) => b.score - a.score);
            const move = possibleMoves[0];
            gameState.player2Pos = { x: move.x, y: move.y };
            updatePlayerPositions();
        }

        // Choose a bomb target that player 1 is likely to click next (adjacent to player 1)
        const bombTargets = [];
        for (let dy = -1; dy <= 1; dy++) {
            for (let dx = -1; dx <= 1; dx++) {
                if (dx === 0 && dy === 0) continue;
                const bx = targetPos.x + dx;
                const by = targetPos.y + dy;
                if (bx < 0 || bx >= 10 || by < 0 || by >= 10) continue;
                if (gameState.board[by][bx] === 'wall') continue;
                if (bx === gameState.player2Pos.x && by === gameState.player2Pos.y) continue;
                bombTargets.push({ x: bx, y: by });
            }
        }

        const bestBombCell = bombTargets.length > 0
            ? bombTargets[Math.floor(Math.random() * bombTargets.length)]
            : { x: gameState.player2Pos.x, y: gameState.player2Pos.y };

        gameState.selectedCell = bestBombCell;

        // Computer will try to place bomb
        setTimeout(() => {
            computerQuiz();
        }, 250);

        gameState.isComputerTurn = false;
    }, 550);
}

function computerQuiz() {
    if (!gameState.gameActive || gameState.currentPlayer !== 2 || gameState.gameMode !== 'pvc') return;
    
    // Computer has 70% chance to answer correctly
    const correctAnswer = Math.random() < 0.7;
    
    showMessage('الكمبيوتر يجيب على السؤال...', 'info');
    
    setTimeout(() => {
        if (correctAnswer) {
            // Computer answers correctly - place hidden bomb
            placeBomb();
            gameState.player2Score += 10;
            updateScores();
            showMessage('الكمبيوتر أجاب بشكل صحيح! تم وضع قنبلة خفية', 'success');
        } else {
            // Computer answers wrong - bomb explodes on computer
            bombExplodesOnPlayer();
            showMessage('الكمبيوتر أجاب بشكل خاطئ! انفجرت القنبلة عليه', 'error');
        }
        
        // Switch turns
        switchTurn();
    }, 700);
}

// Start game (legacy function)
function startGame() {
    startGameMode('pvp');
}

// Reset game
function resetGame() {
    gameState.gameActive = false;

    hideWinCelebration();
    
    // Show mode selection and hide game elements
    document.getElementById('modeSelection').style.display = 'block';
    document.getElementById('gameInfo').style.display = 'none';
    document.getElementById('gameControls').style.display = 'none';
    document.getElementById('gameBoard').innerHTML = '';
    
    showMessage('تم إعادة تعيين اللعبة', 'info');
}

// Add keyboard controls
document.addEventListener('keydown', (event) => {
    if (!gameState.gameActive) return;
    
    // Only allow keyboard controls for human player (player 1) or in PvP mode
    if (gameState.gameMode === 'pvc' && gameState.currentPlayer === 2) return;
    
    // If frozen, open unfreeze quiz (3 attempts)
    if (isCurrentPlayerFrozen()) {
        startUnfreezeQuiz();
        return;
    }
    
    const currentPos = gameState.currentPlayer === 1 ? gameState.player1Pos : gameState.player2Pos;
    let newX = currentPos.x;
    let newY = currentPos.y;
    
    switch(event.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
            newY = Math.max(0, newY - 1);
            break;
        case 'ArrowDown':
        case 's':
        case 'S':
            newY = Math.min(9, newY + 1);
            break;
        case 'ArrowLeft':
        case 'a':
        case 'A':
            newX = Math.max(0, newX - 1);
            break;
        case 'ArrowRight':
        case 'd':
        case 'D':
            newX = Math.min(9, newX + 1);
            break;
        case ' ':
        case 'Enter':
            if (gameState.bombPlaced) {
                showMessage('لا يمكنك وضع قنبلة جديدة الآن، هناك قنبلة موجودة بالفعل', 'info');
                return;
            }
            showQuiz();
            return;
        default:
            return;
    }
    
    // Check if new position is valid
    if (gameState.board[newY][newX] !== 'wall' &&
        !(gameState.currentPlayer === 1 && newX === gameState.player2Pos.x && newY === gameState.player2Pos.y) &&
        !(gameState.currentPlayer === 2 && newX === gameState.player1Pos.x && newY === gameState.player1Pos.y)) {
        
        if (gameState.currentPlayer === 1) {
            gameState.player1Pos = { x: newX, y: newY };
        } else {
            gameState.player2Pos = { x: newX, y: newY };
        }

        playSound('move');
        
        updatePlayerPositions();
        gameState.selectedCell = { x: newX, y: newY };
    }
});

// Initialize game on load
window.onload = () => {
    initializeBoard();
    updateScores();
    updateLives();
};

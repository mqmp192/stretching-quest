// 1. 요청하신 10가지 스트레칭 미션을 대학생 맞춤형 숏폼 스타일로 정제한 배열
const stretchMissions = [
    "🙆‍♂️ 목을 천천히 360도 크게 돌려주기 (10초)",
    "🔄 앞뒤로 어깨 시원하게 롤링하기 (15초)",
    "🙌 두 팔 하늘 높이 기지개 쭉 켜기",
    "🧘 상체 숙여서 발끝 터치 터치!",
    "🪑 발목 잡고 상체 앞뒤로 천천히 흔들기 (20초)",
    "✨ 의자 끝에서 등 뒤 깍지 끼고 가슴 활짝 열기",
    "👐 팔 앞으로 뻗고 손가락 몸 쪽으로 지그시 당기기",
    "🤷‍♂️ 어깨 귀까지 끌어올렸다가 탁! 내려놓기 10회",
    "👤 정면 보고 손가락으로 턱 밀어 목 뒤 늘리기 (20초)",
    "🕊️ 날개뼈를 등 뒤에서 조이듯이 가슴 활짝 펴기"
];

// 2. HTML 요소를 자바스크립트 변수로 매핑
const missionText = document.getElementById("mission-text");
const nextBtn = document.getElementById("next-btn");
const completeBtn = document.getElementById("complete-btn");
const countNumber = document.getElementById("count-number");

// 3. 앱 내 상태 변수 정의 (완료 카운트 및 중복 방지 인덱스)
let completionCount = 0;
let lastMissionIndex = -1; // 직전 인덱스를 저장해 똑같은 미션의 연속 출현을 막습니다.

// 4. '새 미션 받기 ✨' 기능 함수
function generateRandomMission() {
    // 가이드 문구용 흐린 회색 스타일(placeholder-text)을 지워 글씨를 진하게 만듭니다.
    missionText.classList.remove("placeholder-text");

    let randomIndex;
    
    // 이전에 바로 나왔던 스트레칭과 완전히 다른 번호가 나올 때까지 뽑기를 반복합니다.
    do {
        randomIndex = Math.floor(Math.random() * stretchMissions.length);
    } while (randomIndex === lastMissionIndex);

    // 새로 확정된 번호를 갱신하고 화면에 미션을 띄워줍니다.
    lastMissionIndex = randomIndex;
    missionText.innerText = stretchMissions[randomIndex];

    // 새로운 미션이 로드되었으므로 '미션 완료!' 버튼을 활성화합니다.
    completeBtn.disabled = false;
}

// 5. '미션 완료! 🎉' 기능 함수
function finishMission() {
    // 횟수를 1 올리고 스코어판을 최신화합니다.
    completionCount++;
    countNumber.innerText = completionCount;

    // 미션이 완료 처리되었으니 다음 새 미션을 받기 전까지 완료 버튼을 다시 잠급니다.
    completeBtn.disabled = true;
    
    // 이용자에게 소소한 성취감을 주는 칭찬 피드백 문구를 제공합니다.
    missionText.innerText = "✨ 대단해요! 몸에 맑은 에너지가 도는 중입니다. 리프레시 완료!";
    missionText.classList.add("placeholder-text");
}

// 6. 각 조작 버튼에 클릭 이벤트를 연결합니다.
nextBtn.addEventListener("click", generateRandomMission);
completeBtn.addEventListener("click", finishMission);
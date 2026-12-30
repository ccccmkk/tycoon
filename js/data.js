// 요리 타이쿤 자료. 숫자만 고치려면 여기를 보면 된다
const FOOD=['gimbap','ramyun','tteok','gukbap','pajeon','bibim','guksu','donkas','jeyuk','pasta','salad','kimchi','steak','lobster','wine','truffle','canape','sushi','omakase','abalone','shark','tuna'];
// 메뉴 성격: t 조리 시간 배수, k 갈래. 빠른 음식은 싸고 손님 회전이, 느린 음식은 비싸고 요리사가 중요하다
const KIND={quick:['빠른 음식','shoes'],soup:['국물','pot'],spicy:['매운맛','flame'],fancy:['고급','star']};
const TRAIT={gimbap:[.6,'quick'],ramyun:[1,'soup'],tteok:[1.7,'spicy'],gukbap:[.7,'soup'],pajeon:[1,'quick'],bibim:[1.2,'spicy'],guksu:[1.7,'soup'],donkas:[.7,'quick'],jeyuk:[.9,'spicy'],pasta:[1.2,'fancy'],salad:[1.3,'quick'],kimchi:[1.9,'spicy'],steak:[.9,'fancy'],lobster:[1.3,'fancy'],wine:[.35,'quick'],truffle:[1,'quick'],canape:[.8,'quick'],sushi:[.8,'quick'],omakase:[1.8,'fancy'],abalone:[1.6,'soup'],shark:[1.9,'soup'],tuna:[2.2,'fancy']};
// 손님마다 좋아하는 갈래가 있다. 메뉴판에 있으면 그걸 시키고 팁을 준다
const TASTE={girl:'spicy',boy:'quick',office:'quick',grandpa:'soup',cat:'soup',vip:'fancy',lucky:'fancy'};
// 운영 방침: 손님이 쌓일 때마다 셋 중 하나, 같은 방침은 두 번까지. 얻는 것과 잃는 것이 함께 있다
const POLICY=[
  {id:'fast',n:'회전율 장사',ic:'shoes',a:'조리와 식사가 25% 빨라진다',b:'한 그릇 값 -12%'},
  {id:'slow',n:'정성 한 그릇',ic:'star',a:'한 그릇 값 +35%',b:'조리가 25% 느려진다'},
  {id:'crowd',n:'전단지 돌리기',ic:'megaphone',a:'손님이 30% 자주 온다',b:'손님 인내심이 20% 빨리 준다'},
  {id:'calm',n:'편한 의자',ic:'chair',a:'인내심이 30% 천천히 준다',b:'식사 시간이 25% 길어진다'},
  {id:'fire',n:'센 불',ic:'flame',a:'불맛 배수 +0.5',b:'노란 칸이 좁아진다'},
  {id:'regular',n:'단골 우대',ic:'medal',a:'좋아하는 음식을 받으면 값 +60%',b:'다른 손님은 값 -10%'},
  {id:'vip',n:'예약석',ic:'crown',a:'귀한 손님이 두 배 자주 온다',b:'손님이 12% 드물게 온다'},
  {id:'one',n:'한 우물',ic:'pot',a:'메뉴판이 두 개 이하면 값 +50%',b:'셋 이상이면 값 -10%'},
  {id:'buffet',n:'다양한 상',ic:'recipe',a:'메뉴판 하나마다 손님이 8% 자주 온다',b:'조리가 10% 느려진다'},
  {id:'tip',n:'미소 훈련',ic:'coins',a:'별 셋을 받으면 값 +25%',b:'별 하나면 한 푼도 못 받는다'},
];
const STAGES=[
  {name:'동네 분식집',menus:[['원조김밥','gimbap',15],['양은라면','ramyun',35],['매콤떡볶이','tteok',90]],floor:['#c98a50','#b87844'],wall:'#d8604c',trim:'#f8e0b0',cloth:'#e84c4c'},
  {name:'시장 노포 맛집',menus:[['소고기국밥','gukbap',350],['해물파전','pajeon',500],['산채비빔밥','bibim',650],['잔치국수','guksu',900]],floor:['#8a5a3c','#7a4c32'],wall:'#4a6a58',trim:'#e0b070',cloth:'#3c8a6c'},
  {name:'직장인 점심맛집',menus:[['왕돈까스','donkas',2500],['철판제육','jeyuk',3000],['해산물 파스타','pasta',4200],['리코타 샐러드','salad',5500],['돼지 김치찜','kimchi',8000]],floor:['#c8ccd8','#aab0c4'],wall:'#4470b0',trim:'#f0f4ff',cloth:'#f0b040'},
  {name:'프리미엄 다이닝',menus:[['안심 스테이크','steak',60000],['치즈 랍스터','lobster',95000],['레드 와인','wine',150000],['트러플 파스타','truffle',200000],['캐비어 카나페','canape',350000],['대뱃살 스시','sushi',500000],['프라이빗 오마카세','omakase',850000],['전복 특선 요리','abalone',1200000],['샥스핀 수프','shark',2500000],['최상급 블루핀 튜나','tuna',5000000]],floor:['#3c2a5c','#33234e'],wall:'#241a48',trim:'#e8b84c',cloth:'#7a2a5c'},
];
const MAXS={chef:10,serv:12,table:20,speed:14,visit:12};
const PRICE={menu:s=>Math.floor(1000*5**(s.open-1)),chef:s=>Math.floor(1500*3.5**(s.chef-1)),serv:s=>Math.floor(1200*3.5**(s.serv-1)),table:s=>Math.floor(1000*3.2**(s.table-1)),speed:s=>Math.floor(800*s.speed*1.25**(s.speed-1)),visit:s=>Math.floor(900*2.2**(s.visit-1)),up:(m,l)=>Math.floor(m[2]*15*1.445**(l-1))};
const ITEMS=[
  {id:'rush',n:'손님 폭풍',d:'20초 동안 손님이 몰려온다',c:10,ic:'storm',t:20},{id:'crazy',n:'주방 폭주',d:'30초 동안 번개 조리',c:25,ic:'flame',t:30},{id:'spice',n:'마법 가루',d:'60초 동안 수익 2배',c:30,ic:'salt',t:60},
  {id:'cook',n:'장인의 뒤집개',d:'조리 시간 -12%',c:60,ic:'spatula',perm:1},{id:'rev',n:'비밀 조리서',d:'수익 +20%',c:90,ic:'recipe',perm:1},{id:'move',n:'날쌘 운동화',d:'이동 속도 +15%',c:75,ic:'shoes',perm:1},
];
const CHEF_NAMES   = ["순자","복순","명자","정숙","춘자","숙희","옥분","말순","영자","혜숙"];
const SERVER_NAMES = ["철수","민수","박군","지민","민지","도윤","지우","현우","수빈","태호"];

const DIALOGUES = {
    "표준어":{
        order:["저기요 [이름] 씨, 주문할게요.","[이름]! 여기 주문 좀 받아줘요.","실례합니다, 주문 가능할까요?","여기 맛집이라면서요? 주문요!"],
        serve:["와, [이름] 님 솜씨 대단하시네요.","맛있겠어요! 잘 먹겠습니다.","오늘따라 더 정성이 느껴지네요.","[이름] 님 요리는 역시 믿고 먹죠."],
        leave:["깔끔하게 잘 먹고 갑니다!","수고하세요, 또 올게요.","오늘 서비스 정말 최고였어요!","[이름] 씨 고생하셨어요."]
    },
    "경상도":{
        order:["아지매! 요 주문 좀 받으이소!","여 주문하께예! 좀 봐바라!","이보소, 퍼뜩 주문 좀 받으소!","[이름]아! 주문받으라 카이!"],
        serve:["오메, 억수로 맛나보이네예!","[이름] 아지매 손맛이 살아있네!","잘 묵으께예, 고맙심더!","와, 요거 참말로 때깔 곱네."],
        leave:["배 터지게 묵고 갑니데이!","역시 여가 동네 맛집이라예.","담에 또 오께예, 수고하소!","고생하소 [이름] 씨! 지기네예!"]
    },
    "전라도":{
        order:["거시기, 주문 좀 허구마잉!","워메, 맛있겄는디 주문 좀 받어보랑께.","[이름]아, 요 주문 좀 혀라!","저그요, 요라고 주문 좀 허장께!"],
        serve:["어메! 손맛이 허벌나게 좋구마잉!","요거 참말로 맛깔나게 생겼네잉.","[이름] 솜씨가 참말로 고우시당께!","맛나게 묵어불겄소, 감사허요!"],
        leave:["아따, 배부르게 잘 묵고 가부러잉!","솜씨가 겁나게 좋구마잉, 또 올라요.","고생해부렀소 [이름] 씨!","역시 여기가 제일이여잉."]
    },
    "충청도":{
        order:["거, 주문 좀 받으시는겨?","나두 주문 좀 할게유. 천천히 오셔유.","[이름]아, 좀 바쁜겨? 주문 좀 받어.","충청도 사람두 주문은 한대유."],
        serve:["우와, 음식이 참 곱네유.","맛나게두 생겼다. 역시 [이름] 님이네유.","[이름] 씨 솜씨가 보통이 아녀유.","잘 묵겠슈, 고마워유!"],
        leave:["잘 묵고 가유~ 속이 편안허네유.","맛있네유, 담에 또 봐유.","수고해유 [이름] 씨. 고마워유.","음식이 참 정갈허구먼유."]
    }
};
const DIALECTS=Object.keys(DIALOGUES);

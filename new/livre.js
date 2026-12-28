/* 글 책장(절 번호·첫 글자·구절./시.) — t-post.html 에서 떼어 옴. 고치면 여기도 다시 떼기(sub2/mk.py) */

(function () {
var FALLBACK = [["Périsse le jour où je suis né, Et la nuit qui dit: Un enfant mâle est conçu!", "내가 태어난 날이 없어져 버렸으면, 사내아이를 배었다 하던 그 밤도.", "Job 3:3"], ["Ce jour! qu'il se change en ténèbres, Que Dieu n'en ait point souci dans le ciel, Et que la lumière ne rayonne plus sur lui!", "그날이 어둠으로 바뀌어, 하늘의 하느님도 돌보지 않고, 빛도 다시 비추지 않기를!", "Job 3:4"], ["Que l'obscurité et l'ombre de la mort s'en emparent, Que des nuées établissent leur demeure au-dessus de lui, Et que de noirs phénomènes l'épouvantent!", "어둠과 죽음의 그늘이 그날을 차지하고, 구름이 그 위에 머물며, 검은 징조가 그날을 두렵게 하기를!", "Job 3:5"], ["Cette nuit! que les ténèbres en fassent leur proie, Qu'elle disparaisse de l'année, Qu'elle ne soit plus comptée parmi les mois!", "그 밤은 어둠에 삼켜져, 한 해에서 사라지고 달 수에도 들지 않기를!", "Job 3:6"], ["Que cette nuit devienne stérile, Que l'allégresse en soit bannie!", "그 밤은 메마르고, 기쁨은 그 밤에서 쫓겨나기를!", "Job 3:7"], ["Que les étoiles de son crépuscule s'obscurcissent, Qu'elle attende en vain la lumière, Et qu'elle ne voie point les paupières de l'aurore!", "그 밤의 새벽별들은 어두워지고, 헛되이 빛을 기다리며, 새벽의 눈꺼풀을 보지 못하기를!", "Job 3:9"], ["Pourquoi ne suis-je pas mort dans le ventre de ma mère? Pourquoi n'ai-je pas expiré au sortir de ses entrailles?", "어찌하여 나는 어머니 배 속에서 죽지 않았던가? 어찌하여 나오자마자 숨지지 않았던가?", "Job 3:11"], ["Je serais couché maintenant, je serais tranquille, Je dormirais, je reposerais,", "그랬다면 지금쯤 누워 고요히 잠들어 쉬고 있으련만.", "Job 3:13"], ["Ou je n'existerais pas, je serais comme un avorton caché, Comme des enfants qui n'ont pas vu la lumière.", "아니면 묻혀 버린 유산된 아이처럼, 빛을 보지 못한 아이들처럼 아예 없었으련만.", "Job 3:16"], ["Là ne s'agitent plus les méchants, Et là se reposent ceux qui sont fatigués et sans force;", "그곳에서는 악인도 더는 소란 피우지 못하고, 지치고 힘없는 이들이 쉰다.", "Job 3:17"], ["Ce que je crains, c'est ce qui m'arrive; Ce que je redoute, c'est ce qui m'atteint.", "내가 두려워하던 것이 내게 닥치고, 무서워하던 것이 나를 덮친다.", "Job 3:25"], ["Je n'ai ni tranquillité, ni paix, ni repos, Et le trouble s'est emparé de moi.", "내게는 평온도, 평화도, 쉼도 없고, 괴로움만이 나를 사로잡았다.", "Job 3:26"], ["Le sort de l'homme sur la terre est celui d'un soldat, Et ses jours sont ceux d'un mercenaire.", "땅 위에서 사람의 운명은 병사의 것이요, 그의 날은 품팔이꾼의 날이다.", "Job 7:1"], ["Mon corps se couvre de vers et d'une croûte terreuse, Ma peau se crevasse et se dissout.", "내 몸은 구더기와 흙딱지로 덮이고, 살갗은 갈라져 녹아내린다.", "Job 7:5"], ["Mes jours sont plus rapides que la navette du tisserand, Ils s'évanouissent: plus d'espérance!", "내 날은 베틀의 북보다 빨리 지나가, 희망도 없이 사라진다.", "Job 7:6"], ["Souviens-toi que ma vie est un souffle! Mes yeux ne reverront pas le bonheur.", "기억하소서, 내 목숨은 한 줄기 숨결일 뿐. 내 눈은 다시 행복을 보지 못하리이다.", "Job 7:7"], ["L'oeil qui me regarde ne me regardera plus; Ton oeil me cherchera, et je ne serai plus.", "나를 보던 눈이 다시는 나를 보지 못하리니, 당신이 나를 찾아도 나는 이미 없으리이다.", "Job 7:8"], ["Ah! je voudrais être étranglé! Je voudrais la mort plutôt que ces os!", "아, 차라리 숨이 막혀 버렸으면! 이 뼈보다 차라리 죽음을 원하노라!", "Job 7:15"], ["Car je vais me coucher dans la poussière; Tu me chercheras, et je ne serai plus.", "나는 이제 먼지 속에 누우리니, 당신이 나를 찾아도 나는 없으리이다.", "Job 7:21"], ["Mes jours sont plus rapides qu'un courrier; Ils fuient sans avoir vu le bonheur;", "내 날은 파발꾼보다 빨라, 행복을 보지도 못한 채 달아난다.", "Job 9:25"], ["Où règnent l'ombre de la mort et le chaos, Et où la lumière est semblable aux ténèbres.", "죽음의 그늘과 혼돈이 다스리고, 빛마저 어둠과 같은 곳.", "Job 10:22"], ["L'homme né de la femme! Sa vie est courte, sans cesse agitée.", "여인에게서 난 사람이여! 그 삶은 짧고 쉴 새 없이 괴롭다.", "Job 14:1"], ["Il naît, il est coupé comme une fleur; Il fuit et disparaît comme une ombre.", "꽃처럼 피었다가 꺾이고, 그림자처럼 달아나 사라진다.", "Job 14:2"], ["Comment d'un être souillé sortira-t-il un homme pur? Il n'en peut sortir aucun.", "더럽혀진 것에서 어찌 깨끗한 사람이 나오랴? 하나도 나올 수 없다.", "Job 14:4"], ["Mais l'homme meurt, et il perd sa force;", "그러나 사람은 죽고, 그 힘을 잃는다.", "Job 14:10"], ["Si l'homme une fois mort pouvait revivre, J'aurais de l'espoir tout le temps de mes souffrances,", "사람이 한 번 죽고 다시 살 수 있다면, 괴로운 날 내내 희망을 품으련만.", "Job 14:14"], ["La pierre est broyée par les eaux, Et la terre emportée par leur courant; Ainsi tu détruis l'espérance de l'homme.", "물이 돌을 갈아 부수고 물살이 흙을 쓸어 가듯, 당신은 사람의 희망을 무너뜨리신다.", "Job 14:19"], ["C'est pour lui seul qu'il éprouve de la douleur en son corps, C'est pour lui seul qu'il ressent de la tristesse en son âme.", "그는 홀로 몸의 고통을 겪고, 홀로 영혼의 슬픔을 느낀다.", "Job 14:22"], ["Mon espérance, où donc est-elle? Mon espérance, qui peut la voir?", "내 희망은 어디에 있는가? 내 희망을 누가 볼 수 있는가?", "Job 17:15"], ["Je m'adresse à vous, à vous tous qui passez ici! Regardez et voyez s'il est une douleur pareille à ma douleur,", "지나가는 모든 이들이여! 보라, 내 고통과 같은 고통이 또 있는가.", "Lamentations 1:12"], ["Je suis l'homme qui a vu la misère Sous la verge de sa fureur.", "나는 그분 분노의 매 아래서 비참을 겪은 사람이다.", "Lamentations 3:1"], ["Il m'a conduit, mené dans les ténèbres, Et non dans la lumière.", "그분은 나를 빛이 아닌 어둠 속으로 이끄셨다.", "Lamentations 3:2"], ["Il a fait dépérir ma chair et ma peau, Il a brisé mes os.", "그분은 내 살과 살갗을 시들게 하시고, 내 뼈를 부수셨다.", "Lamentations 3:4"], ["Il m'a rassasié d'amertume, Il m'a enivré d'absinthe.", "그분은 나를 쓴맛으로 배불리시고, 쑥으로 취하게 하셨다.", "Lamentations 3:15"], ["Il a brisé mes dents avec des cailloux, Il m'a couvert de cendre.", "그분은 자갈로 내 이를 부수시고, 나를 재로 덮으셨다.", "Lamentations 3:16"], ["Et j'ai dit: Ma force est perdue, Je n'ai plus d'espérance en l'Éternel!", "나는 말하였다. 내 힘은 사라졌고, 주님께 거는 희망도 끊어졌다!", "Lamentations 3:18"], ["Quand je pense à ma détresse et à ma misère, A l'absinthe et au poison; Quand mon âme s'en souvient, Elle est abattue au dedans de moi.", "내 괴로움과 비참함, 쑥과 독을 생각하면, 내 영혼은 속에서 무너져 내린다.", "Lamentations 3:19-20"], ["Il se tiendra solitaire et silencieux, Parce que l'Éternel le lui impose;", "주님께서 지우셨으니, 그는 홀로 말없이 앉아 있으리라.", "Lamentations 3:28"], ["Il mettra sa bouche dans la poussière, Sans perdre toute espérance;", "그는 먼지에 입을 대리라, 희망을 다 잃지는 않은 채.", "Lamentations 3:29"], ["Tu t'es enveloppé d'un nuage, Pour fermer accès à la prière.", "당신은 구름으로 몸을 감싸, 기도가 닿을 길을 막으셨나이다.", "Lamentations 3:44"], ["Les eaux ont inondé ma tête; Je disais: Je suis perdu!", "물이 내 머리 위로 넘쳐흘러, 나는 말하였다. 이제 끝이로구나!", "Lamentations 3:54"], ["J'ai invoqué ton nom, ô Éternel, Du fond de la fosse.", "주님, 깊은 구덩이 밑바닥에서 당신의 이름을 불렀나이다.", "Lamentations 3:55"], ["Car mon âme est rassasiée de maux, Et ma vie s'approche du séjour des morts.", "내 영혼은 불행으로 가득하고, 내 목숨은 죽은 이들의 거처에 다가갑니다.", "Psaume 88:4"], ["Je suis mis au rang de ceux qui descendent dans la fosse, Je suis comme un homme qui n'a plus de force.", "나는 구덩이로 내려가는 이들 가운데 끼었고, 힘이 다한 사람과 같습니다.", "Psaume 88:5"], ["Je suis étendu parmi les morts, Semblable à ceux qui sont tués et couchés dans le sépulcre,", "나는 죽은 이들 사이에 누웠으니, 죽임을 당해 무덤에 누운 자들과 같습니다.", "Psaume 88:6"], ["Tu m'as jeté dans une fosse profonde, Dans les ténèbres, dans les abîmes.", "당신은 나를 깊은 구덩이, 어둠 속, 심연에 던지셨나이다.", "Psaume 88:7"], ["Tu as éloigné de moi mes amis, Tu m'as rendu pour eux un objet d'horreur; Je suis enfermé et je ne puis sortir.", "당신은 벗들을 내게서 멀리하시고 그들에게 나를 끔찍한 것으로 만드셨으니, 나는 갇혀 나갈 수 없나이다.", "Psaume 88:9"], ["Mes yeux se consument dans la souffrance;", "내 눈은 고통 속에 사위어 갑니다.", "Psaume 88:10"], ["Est-ce pour les morts que tu fais des miracles? Les morts se lèvent-ils pour te louer?", "죽은 이들을 위해 기적을 행하시나이까? 죽은 이들이 일어나 당신을 찬양하나이까?", "Psaume 88:11"], ["Parle-t-on de ta bonté dans le sépulcre, De ta fidélité dans l'abîme?", "무덤 속에서 당신의 선하심을, 심연에서 당신의 신실하심을 이야기하나이까?", "Psaume 88:12"], ["Tes prodiges sont-ils connus dans les ténèbres, Et ta justice dans la terre de l'oubli?", "당신의 기적이 어둠 속에서, 당신의 정의가 망각의 땅에서 알려지나이까?", "Psaume 88:13"], ["Pourquoi, Éternel, repousses-tu mon âme? Pourquoi me caches-tu ta face?", "주님, 어찌하여 내 영혼을 물리치시나이까? 어찌하여 얼굴을 숨기시나이까?", "Psaume 88:15"], ["Je suis malheureux et moribond dès ma jeunesse,", "나는 젊어서부터 불행하고 죽어 가는 몸이었나이다.", "Psaume 88:16"], ["Tes fureurs passent sur moi, Tes terreurs m'anéantissent;", "당신의 진노가 나를 휩쓸고, 당신의 두려움이 나를 없애 버립니다.", "Psaume 88:17"], ["Elles m'environnent tout le jour comme des eaux, Elles m'enveloppent toutes à la fois.", "그것들이 온종일 물처럼 나를 에워싸고, 한꺼번에 나를 감쌉니다.", "Psaume 88:18"], ["Tu as éloigné de moi amis et compagnons; Mes intimes ont disparu.", "당신께서 벗과 동무를 내게서 멀리하시니, 가까운 이들이 모두 사라졌나이다.", "Psaume 88:19"], ["Car mes jours s'évanouissent en fumée, Et mes os sont enflammés comme un tison.", "내 날은 연기처럼 사라지고, 내 뼈는 숯불처럼 타오릅니다.", "Psaume 102:4"], ["Mon coeur est frappé et se dessèche comme l'herbe; J'oublie même de manger mon pain.", "내 마음은 얻어맞아 풀처럼 말라 가니, 빵 먹는 것조차 잊었나이다.", "Psaume 102:5"], ["Mes gémissements sont tels Que mes os s'attachent à ma chair.", "신음이 너무 깊어 뼈가 살에 달라붙었나이다.", "Psaume 102:6"], ["Je ressemble au pélican du désert, Je suis comme le chat-huant des ruines;", "나는 광야의 펠리컨 같고, 폐허의 올빼미와 같습니다.", "Psaume 102:7"], ["Je n'ai plus de sommeil, et je suis Comme l'oiseau solitaire sur un toit.", "나는 잠을 잃었고, 지붕 위의 외로운 새와 같습니다.", "Psaume 102:8"], ["Je mange la poussière au lieu de pain, Et je mêle des larmes à ma boisson,", "나는 빵 대신 먼지를 먹고, 마실 것에 눈물을 섞습니다.", "Psaume 102:10"], ["Mes jours sont comme l'ombre à son déclin, Et je me dessèche comme l'herbe.", "내 날은 기우는 그림자 같고, 나는 풀처럼 말라 갑니다.", "Psaume 102:12"], ["Il a brisé ma force dans la route, Il a abrégé mes jours.", "그분은 길에서 내 힘을 꺾으시고, 내 날을 줄이셨다.", "Psaume 102:24"], ["Je m'en vais comme l'ombre à son déclin, Je suis chassé comme la sauterelle.", "나는 기우는 그림자처럼 사라져 가고, 메뚜기처럼 쫓겨납니다.", "Psaume 109:23"], ["L'homme est semblable à un souffle, Ses jours sont comme l'ombre qui passe.", "사람은 숨결과 같고, 그의 날은 지나가는 그림자와 같다.", "Psaume 144:4"], ["Il se souvient que nous sommes poussière.", "그분은 우리가 먼지임을 기억하신다.", "Psaume 103:14"], ["Tu leur retires le souffle: ils expirent, Et retournent dans leur poussière.", "당신이 숨을 거두시면 그들은 숨지고, 제 먼지로 돌아갑니다.", "Psaume 104:29"], ["Leur souffle s'en va, ils rentrent dans la terre, Et ce même jour leurs desseins périssent.", "숨이 떠나면 그들은 흙으로 돌아가고, 그날로 그들의 계획도 사라진다.", "Psaume 146:4"], ["Tu fais rentrer les hommes dans la poussière,", "당신은 사람을 먼지로 돌려보내십니다.", "Psaume 90:3"], ["Mon Dieu! mon Dieu! pourquoi m'as-tu abandonné?", "나의 하느님, 나의 하느님, 어찌하여 나를 버리셨나이까?", "Psaume 22:2"], ["Du fond de l'abîme je t'invoque, ô Éternel!", "깊은 구렁 속에서 당신을 부르나이다, 주님!", "Psaume 130:1"], ["Vanité des vanités, dit l'Ecclésiaste, vanité des vanités, tout est vanité.", "헛되고 헛되다, 코헬렛이 말한다. 헛되고 헛되니, 모든 것이 헛되다.", "Ecclésiaste 1:2"], ["Tout va dans un même lieu; tout a été fait de la poussière, et tout retourne à la poussière.", "모두가 한곳으로 간다. 모든 것이 먼지에서 났으니, 모든 것이 먼지로 돌아간다.", "Ecclésiaste 3:20"], ["Car qui sait ce qui est bon pour l'homme dans la vie, pendant le nombre des jours de sa vie de vanité, qu'il passe comme une ombre?", "그림자처럼 지나가는 헛된 삶의 날 동안, 무엇이 사람에게 좋은지 누가 알겠는가?", "Ecclésiaste 6:12"], ["avant que s'obscurcissent le soleil et la lumière, la lune et les étoiles,", "해와 빛, 달과 별들이 어두워지기 전에.", "Ecclésiaste 12:2"], ["avant que le cordon d'argent se détache, que le vase d'or se brise,", "은줄이 끊어지고, 금 그릇이 깨지기 전에.", "Ecclésiaste 12:6"], ["avant que la poussière retourne à la terre, comme elle y était, et que l'esprit retourne à Dieu qui l'a donné.", "먼지는 본디 있던 땅으로 돌아가고, 숨은 그것을 주신 하느님께 돌아가기 전에.", "Ecclésiaste 12:7"], ["Vanité des vanités, dit l'Ecclésiaste, tout est vanité.", "헛되고 헛되다, 코헬렛이 말한다. 모든 것이 헛되다.", "Ecclésiaste 12:8"], ["C'est à la sueur de ton visage que tu mangeras du pain, jusqu'à ce que tu retournes dans la terre, d'où tu as été pris; car tu es poussière, et tu retourneras dans la poussière.", "너는 흙에서 났으니 흙으로 돌아갈 때까지 얼굴에 땀을 흘려야 빵을 먹으리라. 너는 먼지이니 먼지로 돌아가리라.", "Genèse 3:19"], ["Maudit soit le jour où je suis né! Que le jour où ma mère m'a enfanté Ne soit pas béni!", "내가 태어난 날이 저주를 받아라! 어머니가 나를 낳은 날이 복을 받지 말아라!", "Jérémie 20:14"], ["Car la mort est montée par nos fenêtres, Elle a pénétré dans nos palais;", "죽음이 우리 창문으로 올라와, 우리 궁궐 안으로 스며들었다.", "Jérémie 9:21"], ["Toute chair est comme l'herbe, Et tout son éclat comme la fleur des champs.", "모든 육체는 풀과 같고, 그 아름다움은 들꽃과 같다.", "Ésaïe 40:6"], ["Te voilà tombé du ciel, Astre brillant, fils de l'aurore!", "너는 하늘에서 떨어졌구나, 빛나는 별, 새벽의 아들이여!", "Ésaïe 14:12"], ["Mon âme est triste jusqu'à la mort;", "내 영혼이 죽을 만큼 슬프다.", "Matthieu 26:38"], ["Je regardai, et voici, parut un cheval d'une couleur pâle. Celui qui le montait se nommait la mort,", "내가 보니, 창백한 빛깔의 말이 나타났는데, 그 위에 탄 자의 이름은 죽음이었다.", "Apocalypse 6:8"], ["Car le salaire du péché, c'est la mort;", "죄의 삯은 죽음이다.", "Romains 6:23"], ["« Si nous confessons nos péchés, il est fidèle et juste pour nous les pardonner »", "우리가 죄를 고백하면, 그는 신실하고 의로우시어 우리 죄를 용서하신다.", "— 1 Jean 1:9"], ["« Si vos péchés sont comme le cramoisi, ils deviendront blancs comme la neige »", "너희 죄가 진홍빛 같아도 눈처럼 희어지리라.", "— Ésaïe 1:18"], ["« Autant l'orient est éloigné de l'occident, autant il éloigne de nous nos transgressions »", "동쪽이 서쪽에서 먼 것처럼, 우리의 허물을 우리에게서 멀리 두신다.", "— Psaume 103:12"], ["« Lave-moi complètement de mon iniquité, et purifie-moi de mon péché »", "내 죄악을 온전히 씻어 주시고, 내 죄에서 나를 깨끗하게 하소서.", "— Psaume 51:4"], ["« Lave-moi, et je serai plus blanc que la neige »", "나를 씻어 주소서, 그러면 내가 눈보다 희어지리이다.", "— Psaume 51:9"], ["« O Dieu ! crée en moi un cœur pur »", "하느님, 내 안에 깨끗한 마음을 지어 주소서.", "— Psaume 51:12"], ["« J'ai dit : J'avouerai mes transgressions à l'Éternel ! Et tu as effacé la peine de mon péché »", "내가 말하기를, 내 허물을 주께 고백하리라 하였더니 주께서 내 죄의 벌을 지우셨나이다.", "— Psaume 32:5"], ["« Tu jetteras au fond de la mer tous leurs péchés »", "주께서 그들의 모든 죄를 바다 깊은 곳에 던지시리라.", "— Michée 7:19"], ["« C'est moi, moi qui efface tes transgressions, et je ne me souviendrai plus de tes péchés »", "나, 바로 내가 네 허물을 지우고, 네 죄를 다시는 기억하지 아니하리라.", "— Ésaïe 43:25"], ["« Tes péchés sont pardonnés »", "네 죄가 용서받았다.", "— Luc 7:48"], ["« Je ne te condamne pas non plus : va, et ne pèche plus »", "나도 너를 정죄하지 않는다. 가서, 다시는 죄짓지 마라.", "— Jean 8:11"], ["« Confessez donc vos péchés les uns aux autres, et priez les uns pour les autres »", "그러므로 서로 죄를 고백하고, 서로를 위해 기도하라.", "— Jacques 5:16"], ["L'Éternel est mon berger: je ne manquerai de rien.", "주님은 나의 목자시니, 내게 부족함이 없으리라.", "Psaume 23:1"], ["Quand je marche dans la vallée de l'ombre de la mort, Je ne crains aucun mal, car tu es avec moi: Ta houlette et ton bâton me rassurent.", "내가 죽음의 그늘진 골짜기를 걸어도 두렵지 않으니, 당신이 나와 함께 계시고 당신의 막대기와 지팡이가 나를 안심시키나이다.", "Psaume 23:4"], ["Car Dieu a tant aimé le monde qu'il a donné son Fils unique, afin que quiconque croit en lui ne périsse point, mais qu'il ait la vie éternelle.", "하느님이 세상을 이처럼 사랑하시어 외아들을 주셨으니, 그를 믿는 사람은 누구나 멸망하지 않고 영원한 생명을 얻으리라.", "Jean 3:16"], ["Jésus pleura.", "예수께서 우셨다.", "Jean 11:35"], ["Venez à moi, vous tous qui êtes fatigués et chargés, et je vous donnerai du repos.", "지치고 무거운 짐 진 이들아, 모두 내게로 오너라. 내가 너희를 쉬게 하리라.", "Matthieu 11:28"], ["Heureux les affligés, car ils seront consolés!", "슬퍼하는 이들은 복되다. 그들이 위로를 받으리라!", "Matthieu 5:4"], ["Je puis tout par celui qui me fortifie.", "나에게 힘을 주시는 분 안에서 나는 무엇이든 할 수 있다.", "Philippiens 4:13"], ["Je vous laisse la paix, je vous donne ma paix. Je ne vous donne pas comme le monde donne. Que votre coeur ne se trouble point, et ne s'alarme point.", "평화를 너희에게 남기고 내 평화를 너희에게 준다. 세상이 주는 것과 같지 않으니, 마음이 흔들리지도 두려워하지도 마라.", "Jean 14:27"], ["Ne crains rien, car je suis avec toi; Ne promène pas des regards inquiets, car je suis ton Dieu;", "두려워하지 마라, 내가 너와 함께 있다. 불안하게 두리번거리지 마라, 내가 너의 하느님이다.", "Ésaïe 41:10"], ["Le soir arrivent les pleurs, Et le matin l'allégresse.", "저녁에는 눈물이 찾아와도, 아침에는 기쁨이 오리라.", "Psaume 30:6"], ["Il essuiera toute larme de leurs yeux, et la mort ne sera plus, et il n'y aura plus ni deuil, ni cri, ni douleur,", "그분이 그들의 눈에서 모든 눈물을 닦아 주시리니, 다시는 죽음도, 슬픔도, 울부짖음도, 아픔도 없으리라.", "Apocalypse 21:4"], ["Mets-moi comme un sceau sur ton coeur, Comme un sceau sur ton bras; Car l'amour est fort comme la mort,", "나를 도장처럼 네 마음에, 도장처럼 네 팔에 새겨 다오. 사랑은 죽음처럼 강하니.", "Cantique des cantiques 8:6"], ["La crainte n'est pas dans l'amour, mais l'amour parfait bannit la crainte;", "사랑 안에는 두려움이 없고, 완전한 사랑은 두려움을 몰아낸다.", "1 Jean 4:18"], ["l'esprit est bien disposé, mais la chair est faible.", "마음은 원하지만 육신이 약하구나.", "Matthieu 26:41"], ["L'Éternel est près de ceux qui ont le coeur brisé, Et il sauve ceux qui ont l'esprit dans l'abattement.", "주님은 마음이 부서진 이들 곁에 계시고, 영이 꺾인 이들을 구하신다.", "Psaume 34:19"], ["La lumière luit dans les ténèbres, et les ténèbres ne l'ont point reçue.", "빛이 어둠 속에 비치되, 어둠은 그 빛을 받아들이지 않았다.", "Jean 1:5"], ["Je lève mes yeux vers les montagnes... D'où me viendra le secours?", "내가 산을 향하여 눈을 드노라… 나의 도움은 어디서 오는가?", "Psaume 121:1"], ["Ta parole est une lampe à mes pieds, Et une lumière sur mon sentier.", "당신의 말씀은 내 발의 등불이요, 내 길의 빛이옵니다.", "Psaume 119:105"], ["Il y a un temps pour tout, un temps pour toute chose sous les cieux:", "모든 것에는 때가 있고, 하늘 아래 모든 일에는 시기가 있다.", "Ecclésiaste 3:1"], ["un temps pour pleurer, et un temps pour rire; un temps pour se lamenter, et un temps pour danser;", "울 때가 있고 웃을 때가 있으며, 슬퍼할 때가 있고 춤출 때가 있다.", "Ecclésiaste 3:4"], ["Maintenant donc ces trois choses demeurent: la foi, l'espérance, la charité; mais la plus grande de ces choses, c'est la charité.", "그러므로 이제 믿음, 희망, 사랑, 이 세 가지는 남는다. 그 가운데 가장 큰 것은 사랑이다.", "1 Corinthiens 13:13"]];
window.RQ_VERSES = FALLBACK;
})();

(function () {
var RM = [[1000,'M'],[900,'CM'],[500,'D'],[400,'CD'],[100,'C'],[90,'XC'],[50,'L'],[40,'XL'],[10,'X'],[9,'IX'],[5,'V'],[4,'IV'],[1,'I']];
function roman(n) { var o = ''; RM.forEach(function (p) { while (n >= p[0]) { o += p[1]; n -= p[0]; } }); return o; }
function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }

/* ── 사랑 구절 (Louis Segond 1910) — 세부: 연인 그리움 이별 짝사랑 금지 맹세 죽음 욕망 ── */
var LOVE = [
["Mon bien-aimé est à moi, et je suis à lui; Il fait paître son troupeau parmi les lis.", "내 사랑하는 이는 내 것이요 나는 그의 것이라, 그가 백합화 가운데서 양 떼를 먹이는구나.", "Cantique des cantiques 2:16", "연인"],
["Je suis à mon bien-aimé, et mon bien-aimé est à moi;", "나는 내 사랑하는 이의 것이요, 내 사랑하는 이는 나의 것이라.", "Cantique des cantiques 6:3", "연인 맹세"],
["Tu es toute belle, mon amie, et il n'y a point en toi de défaut.", "나의 사랑아, 너는 온전히 아름다워 네게 아무 흠이 없구나.", "Cantique des cantiques 4:7", "연인"],
["C'est pourquoi l'homme quittera son père et sa mère, et s'attachera à sa femme, et ils deviendront une seule chair.", "그러므로 사람이 아비와 어미를 떠나 아내와 하나가 되어, 둘이 한 몸을 이루리라.", "Genèse 2:24", "연인 맹세"],
["La charité est patiente, elle est pleine de bonté;", "사랑은 오래 참고, 사랑은 온유하며.", "1 Corinthiens 13:4", "연인"],
["Sur ma couche, pendant les nuits, j'ai cherché celui que mon coeur aime; Je l'ai cherché, et je ne l'ai point trouvé.", "밤마다 잠자리에서 내 마음이 사랑하는 이를 찾았노라. 찾아도 찾지 못하였노라.", "Cantique des cantiques 3:1", "그리움 짝사랑"],
["Je me lèverai, et je ferai le tour de la ville, Dans les rues et sur les places; Je chercherai celui que mon coeur aime...", "내가 일어나 성 안을 돌아다니며 거리와 광장에서 내 마음이 사랑하는 이를 찾으리라…", "Cantique des cantiques 3:2", "그리움"],
["Soutenez-moi avec des gâteaux de raisins, Fortifiez-moi avec des pommes; Car je suis malade d'amour.", "건포도 떡으로 나를 붙들어 주고 사과로 내 힘을 돋워 다오. 내가 사랑으로 병이 났노라.", "Cantique des cantiques 2:5", "그리움 짝사랑 욕망"],
["Je vous en conjure, filles de Jérusalem, Si vous trouvez mon bien-aimé, Que lui direz-vous?... Que je suis malade d'amour.", "예루살렘의 딸들아, 너희가 내 사랑하는 이를 만나거든 무어라 전하겠느냐… 내가 사랑으로 병이 났다고 하여라.", "Cantique des cantiques 5:8", "그리움 짝사랑"],
["J'ai ouvert à mon bien-aimé; Mais mon bien-aimé s'en était allé, il avait disparu. Je l'ai cherché, et je ne l'ai point trouvé; Je l'ai appelé, et il ne m'a point répondu.", "내가 내 사랑하는 이에게 문을 열었으나 그는 이미 떠나 사라졌더라. 찾아도 찾지 못하였고 불러도 대답이 없었노라.", "Cantique des cantiques 5:6", "이별 짝사랑 그리움"],
["Fuis, mon bien-aimé! Sois semblable à la gazelle ou au faon des biches, Sur les montagnes des aromates!", "내 사랑하는 이여, 달아나라! 향기로운 산 위의 노루와 어린 사슴처럼.", "Cantique des cantiques 8:14", "이별"],
["Elle pleure pendant la nuit, et ses joues sont couvertes de larmes; De tous ceux qui l'aimaient nul ne la console;", "그녀가 밤새 울어 뺨에 눈물이 마르지 않는구나. 그녀를 사랑하던 이들 가운데 위로하는 자 하나 없도다.", "Lamentations 1:2", "이별"],
["Je suis dans la douleur à cause de toi, Jonathan, mon frère! Tu faisais tout mon plaisir; Ton amour pour moi était admirable, Au-dessus de l'amour des femmes.", "내 형제 요나단이여, 너로 인해 내가 괴롭구나! 너는 나의 온 기쁨이었고, 나를 향한 네 사랑은 여인의 사랑보다 놀라웠도다.", "2 Samuel 1:26", "이별 죽음"],
["Ainsi Jacob servit sept années pour Rachel: et elles furent à ses yeux comme quelques jours, parce qu'il l'aimait.", "야곱이 라헬을 위하여 일곱 해를 섬겼으나, 그를 사랑하였기에 그 세월이 며칠처럼 여겨졌더라.", "Genèse 29:20", "짝사랑 맹세"],
["Puis Amnon eut pour elle une forte aversion, plus forte que n'avait été son amour.", "그 뒤 암논은 그녀를 몹시 미워하였으니, 그 미움이 전에 사랑하던 사랑보다 더 컸더라.", "2 Samuel 13:15", "금지"],
["Les eaux dérobées sont douces, Et le pain du mystère est agréable!", "훔친 물이 달고, 몰래 먹는 떡이 맛이 좋다!", "Proverbes 9:17", "금지 욕망"],
["Quelqu'un mettra-t-il du feu dans son sein, Sans que ses vêtements s'enflamment?", "사람이 불을 품에 안고서 그 옷이 타지 않을 수 있겠느냐?", "Proverbes 6:27", "금지 욕망"],
["Car les lèvres de l'étrangère distillent le miel, Et son palais est plus doux que l'huile;", "낯선 여인의 입술은 꿀을 떨어뜨리고, 그 입은 기름보다 부드러우니라.", "Proverbes 5:3", "금지 욕망"],
["quiconque regarde une femme pour la convoiter a déjà commis un adultère avec elle dans son coeur.", "누구든지 여자를 보고 음욕을 품는 자는 마음으로 이미 간음하였느니라.", "Matthieu 5:28", "금지 욕망"],
["Qu'il me baise des baisers de sa bouche! Car ton amour vaut mieux que le vin,", "그가 그 입술로 내게 입 맞추기를 원하노라. 너의 사랑은 포도주보다 나으니.", "Cantique des cantiques 1:2", "욕망 연인"],
["Tu me ravis le coeur, ma soeur, ma fiancée,", "나의 누이, 나의 신부여, 네가 내 마음을 빼앗았구나.", "Cantique des cantiques 4:9", "욕망 연인"],
["où tu iras j'irai, où tu demeureras je demeurerai;", "당신이 가는 곳에 나도 가고, 당신이 머무는 곳에 나도 머물겠나이다.", "Ruth 1:16", "맹세"],
["où tu mourras je mourrai, et j'y serai enterrée.", "당신이 죽는 곳에서 나도 죽어 거기 묻히겠나이다.", "Ruth 1:17", "맹세 죽음"],
["Je t'aime d'un amour éternel;", "내가 영원한 사랑으로 너를 사랑하노라.", "Jérémie 31:3", "맹세"],
["elle excuse tout, elle croit tout, elle espère tout, elle supporte tout.", "모든 것을 덮어 주고, 모든 것을 믿으며, 모든 것을 바라고, 모든 것을 견디느니라.", "1 Corinthiens 13:7", "맹세"],
["Les grandes eaux ne peuvent éteindre l'amour, Et les fleuves ne le submergeraient pas;", "많은 물도 이 사랑을 끄지 못하고, 강물도 덮어 버리지 못하리라.", "Cantique des cantiques 8:7", "맹세 죽음"],
["Mets-moi comme un sceau sur ton coeur, Comme un sceau sur ton bras; Car l'amour est fort comme la mort,", "나를 도장처럼 네 마음에, 도장처럼 네 팔에 새겨 다오. 사랑은 죽음처럼 강하니.", "Cantique des cantiques 8:6", "죽음 맹세 연인"],
["Il n'y a pas de plus grand amour que de donner sa vie pour ses amis.", "사람이 벗을 위하여 제 목숨을 내어놓는 것보다 더 큰 사랑은 없느니라.", "Jean 15:13", "죽음 맹세"]
];

/* ── 프랑스 시 (저작권이 끝난 옛 시, 번역은 직접) — t: n 우울 / l 사랑 ── */
var POEMS = [
{t:'n', k:'밤 죽음', fr:"Bientôt nous plongerons dans les froides ténèbres ;/Adieu, vive clarté de nos étés trop courts !", ko:"머지않아 우리는 차가운 어둠 속으로 잠기리라./잘 가라, 너무도 짧았던 우리 여름의 생생한 빛이여!", by:"Charles Baudelaire, « Chant d’automne »"},
{t:'n', k:'밤 슬픔', fr:"Quand le ciel bas et lourd pèse comme un couvercle/Sur l’esprit gémissant en proie aux longs ennuis,", ko:"낮고 무거운 하늘이 뚜껑처럼 내리누를 때,/긴 권태에 시달리며 신음하는 영혼 위로,", by:"Charles Baudelaire, « Spleen »"},
{t:'n', k:'슬픔', fr:"Ma jeunesse ne fut qu’un ténébreux orage,/Traversé çà et là par de brillants soleils ;", ko:"내 젊음은 어두운 폭풍우일 뿐이었다./여기저기 눈부신 햇살이 가로질렀을 뿐.", by:"Charles Baudelaire, « L’Ennemi »"},
{t:'n', k:'밤 슬픔', fr:"Sois sage, ô ma Douleur, et tiens-toi plus tranquille./Tu réclamais le Soir ; il descend ; le voici :", ko:"얌전히 있어라, 오 나의 고통이여, 좀 더 고요히./너는 저녁을 원했지. 저녁이 내려온다. 여기 왔다.", by:"Charles Baudelaire, « Recueillement »"},
{t:'n', k:'죽음', fr:"Dans une terre grasse et pleine d’escargots/Je veux creuser moi-même une fosse profonde,", ko:"달팽이 가득한 기름진 땅에/나는 손수 깊은 구덩이를 파고 싶다.", by:"Charles Baudelaire, « Le Mort joyeux »"},
{t:'n', k:'슬픔', fr:"J’ai plus de souvenirs que si j’avais mille ans.", ko:"나는 천 년을 산 것보다 더 많은 기억을 지녔다.", by:"Charles Baudelaire, « Spleen »"},
{t:'n', k:'죽음', fr:"Souviens-toi que le Temps est un joueur avide/Qui gagne sans tricher, à tout coup ! c’est la loi.", ko:"기억하라, 시간은 탐욕스러운 노름꾼이니/속임수 없이도 매번 이긴다! 그것이 법칙이다.", by:"Charles Baudelaire, « L’Horloge »"},
{t:'n', k:'밤 죽음', fr:"Le soleil s’est noyé dans son sang qui se fige.", ko:"태양은 엉겨 붙는 제 피 속에 빠져 죽었다.", by:"Charles Baudelaire, « Harmonie du soir »"},
{t:'n', k:'슬픔', fr:"Les sanglots longs/Des violons/De l’automne/Blessent mon cœur/D’une langueur/Monotone.", ko:"가을의/바이올린의/긴 흐느낌이/단조로운/나른함으로/내 마음을 찌른다.", by:"Paul Verlaine, « Chanson d’automne »"},
{t:'nl', k:'슬픔 짝사랑', fr:"Il pleure dans mon cœur/Comme il pleut sur la ville ;/Quelle est cette langueur/Qui pénètre mon cœur ?", ko:"내 마음에 눈물이 내린다/도시 위로 비가 내리듯./내 마음속으로 스며드는/이 나른함은 무엇인가?", by:"Paul Verlaine, « Il pleure dans mon cœur »"},
{t:'n', k:'슬픔', fr:"— Qu’as-tu fait, ô toi que voilà/Pleurant sans cesse,/Dis, qu’as-tu fait, toi que voilà,/De ta jeunesse ?", ko:"— 너는 무엇을 했느냐, 거기/끝없이 우는 너는,/말해 보라, 거기 있는 너는/네 젊음을 어찌했느냐?", by:"Paul Verlaine, « Le ciel est, par-dessus le toit »"},
{t:'n', k:'밤 슬픔', fr:"Je suis le Ténébreux, – le Veuf, – l’Inconsolé,/Le Prince d’Aquitaine à la Tour abolie :", ko:"나는 어둠에 싸인 자, 홀아비, 위로받지 못한 자,/무너진 탑의 아키텐 왕자.", by:"Gérard de Nerval, « El Desdichado »"},
{t:'nl', k:'밤 죽음 이별', fr:"Ma seule Étoile est morte, – et mon luth constellé/Porte le Soleil noir de la Mélancolie.", ko:"나의 단 하나의 별은 죽었고, 별이 박힌 내 류트는/우울의 검은 태양을 지니고 있다.", by:"Gérard de Nerval, « El Desdichado »"},
{t:'n', k:'죽음', fr:"Il dort dans le soleil, la main sur sa poitrine/Tranquille. Il a deux trous rouges au côté droit.", ko:"그는 햇살 속에 잠들어 있다, 가슴에 손을 얹고/고요히. 오른쪽 옆구리에 붉은 구멍이 두 개 나 있다.", by:"Arthur Rimbaud, « Le Dormeur du val »"},
{t:'nl', k:'죽음 슬픔 이별', fr:"Je marcherai les yeux fixés sur mes pensées,/Sans rien voir au dehors, sans entendre aucun bruit,", ko:"나는 내 생각에 눈을 고정한 채 걸어가리라,/바깥의 아무것도 보지 않고, 아무 소리도 듣지 않고.", by:"Victor Hugo, « Demain, dès l’aube »"},
{t:'nl', k:'슬픔 그리움 이별', fr:"Un seul être vous manque, et tout est dépeuplé.", ko:"단 한 사람이 없을 뿐인데, 온 세상이 텅 비었다.", by:"Alphonse de Lamartine, « L’Isolement »"},
{t:'nl', k:'밤 이별', fr:"Ô temps ! suspends ton vol, et vous, heures propices !/Suspendez votre cours :", ko:"오 시간이여! 너의 날갯짓을 멈추어라, 그리고 너희 좋은 시절이여!/너희 흐름을 멈추어라.", by:"Alphonse de Lamartine, « Le Lac »"},
{t:'n', k:'슬픔', fr:"J’ai perdu ma force et ma vie,/Et mes amis et ma gaieté ;", ko:"나는 내 힘과 내 삶을 잃었다,/내 벗들과 내 즐거움마저도.", by:"Alfred de Musset, « Tristesse »"},
{t:'n', k:'죽음', fr:"Mais où sont les neiges d’antan ?", ko:"그러나 지난해의 눈은 어디에 있는가?", by:"François Villon, « Ballade des dames du temps jadis »"},
{t:'l', k:'연인', fr:"Mignonne, allons voir si la rose/Qui ce matin avoit desclose/Sa robe de pourpre au Soleil,", ko:"귀여운 이여, 가서 보자꾸나/오늘 아침 햇살 아래/자줏빛 옷을 펼친 그 장미를.", by:"Pierre de Ronsard, « Ode à Cassandre »"},
{t:'l', k:'연인 욕망', fr:"Vivez, si m’en croyez, n’attendez à demain :/Cueillez dès aujourd’hui les roses de la vie.", ko:"내 말을 믿거든 지금 살아라, 내일을 기다리지 말고./오늘부터 삶의 장미를 꺾어라.", by:"Pierre de Ronsard, « Quand vous serez bien vieille »"},
{t:'l', k:'연인 죽음', fr:"Le temps s’en va, le temps s’en va, ma Dame,/Las ! le temps non, mais nous nous en allons,", ko:"세월이 가요, 세월이 가요, 나의 귀부인이여,/아! 세월이 아니라 우리가 가는 것이지요.", by:"Pierre de Ronsard, « Je vous envoie un bouquet »"},
{t:'nl', k:'죽음 이별', fr:"Comme on voit sur la branche au mois de mai la rose/En sa belle jeunesse, en sa première fleur,", ko:"오월 가지 위의 장미를 보듯이,/아름다운 젊음 속, 첫 꽃으로 핀 그 장미를.", by:"Pierre de Ronsard, « Sur la mort de Marie »"},
{t:'l', k:'욕망 짝사랑 금지', fr:"Je vis, je meurs : je me brûle et me noie ;/J’ai chaud extrême en endurant froidure :", ko:"나는 살고, 나는 죽는다. 불타면서 물에 잠긴다./추위를 견디는데도 몹시 뜨겁다.", by:"Louise Labé, Sonnet VIII"},
{t:'l', k:'욕망', fr:"Baise m’encor, rebaise-moi et baise :", ko:"다시 입 맞춰 주오, 또 입 맞춰, 또 입 맞춰 주오.", by:"Louise Labé, Sonnet XVIII"},
{t:'l', k:'그리움 맹세', fr:"Tant que mes yeux pourront larmes épandre/A l’heur passé avec toi regretter,", ko:"내 눈이 눈물을 쏟을 수 있는 한,/너와 함께한 지난 행복을 그리워하리라.", by:"Louise Labé, Sonnet XIV"},
{t:'l', k:'연인 짝사랑', fr:"Voici des fruits, des fleurs, des feuilles et des branches/Et puis voici mon cœur qui ne bat que pour vous.", ko:"여기 열매와 꽃과 잎과 가지가 있어요./그리고 여기, 당신만을 위해 뛰는 내 심장이 있어요.", by:"Paul Verlaine, « Green »"},
{t:'l', k:'그리움 짝사랑', fr:"Je fais souvent ce rêve étrange et pénétrant/D’une femme inconnue, et que j’aime, et qui m’aime", ko:"나는 자주 이상하고도 사무치는 꿈을 꾼다./모르는 여인, 내가 사랑하고 나를 사랑하는 여인의 꿈을.", by:"Paul Verlaine, « Mon rêve familier »"},
{t:'l', k:'그리움 이별', fr:"Souvenir, souvenir, que me veux-tu ?", ko:"추억이여, 추억이여, 나에게 무엇을 바라느냐?", by:"Paul Verlaine, « Nevermore »"},
{t:'l', k:'이별', fr:"— Qu’il était bleu, le ciel, et grand, l’espoir !/— L’espoir a fui, vaincu, vers le ciel noir.", ko:"— 하늘은 얼마나 푸르고, 희망은 얼마나 컸던가!/— 희망은 패하여 검은 하늘로 달아났지.", by:"Paul Verlaine, « Colloque sentimental »"},
{t:'l', k:'이별', fr:"Dans le vieux parc solitaire et glacé/Deux formes ont tout à l’heure passé.", ko:"쓸쓸하고 얼어붙은 옛 정원을/두 그림자가 방금 지나갔다.", by:"Paul Verlaine, « Colloque sentimental »"},
{t:'l', k:'연인 죽음', fr:"Mon enfant, ma sœur,/Songe à la douceur/D’aller là-bas vivre ensemble !/Aimer à loisir,/Aimer et mourir/Au pays qui te ressemble !", ko:"내 아이, 내 누이여,/생각해 보렴, 그 달콤함을/저곳에 가서 함께 사는 일을!/마음껏 사랑하고,/사랑하다 죽는 일을/너를 닮은 그 나라에서!", by:"Charles Baudelaire, « L’Invitation au voyage »"},
{t:'l', k:'연인 그리움', fr:"Mère des souvenirs, maîtresse des maîtresses,/Ô toi, tous mes plaisirs ! ô toi, tous mes devoirs !", ko:"추억의 어머니, 연인 중의 연인이여,/오 그대, 나의 모든 기쁨이여! 오 그대, 나의 모든 의무여!", by:"Charles Baudelaire, « Le Balcon »"},
{t:'l', k:'이별 짝사랑', fr:"Car j’ignore où tu fuis, tu ne sais où je vais,/Ô toi que j’eusse aimée, ô toi qui le savais !", ko:"너는 어디로 달아나는지 나는 모르고, 내가 어디로 가는지 너는 모른다./오 내가 사랑했을 그대여, 오 그것을 알고 있던 그대여!", by:"Charles Baudelaire, « À une passante »"},
{t:'l', k:'그리움 금지', fr:"Ton souvenir en moi luit comme un ostensoir !", ko:"네 추억이 내 안에서 성체 현시대처럼 빛난다!", by:"Charles Baudelaire, « Harmonie du soir »"},
{t:'l', k:'금지 욕망', fr:"Toi qui, comme un coup de couteau,/Dans mon cœur plaintif es entrée ;", ko:"칼날의 일격처럼/신음하는 내 심장 속으로 들어온 너.", by:"Charles Baudelaire, « Le Vampire »"},
{t:'l', k:'짝사랑 금지', fr:"Je t’adore à l’égal de la voûte nocturne,/Ô vase de tristesse, ô grande taciturne,", ko:"나는 밤하늘의 궁륭만큼 너를 숭배한다,/오 슬픔의 그릇이여, 오 깊이 말 없는 여인이여.", by:"Charles Baudelaire, « Je t’adore à l’égal de la voûte nocturne »"},
{t:'l', k:'금지 욕망', fr:"Viens-tu du ciel profond ou sors-tu de l’abîme,/Ô Beauté ?", ko:"너는 깊은 하늘에서 왔느냐, 심연에서 나왔느냐,/오 아름다움이여?", by:"Charles Baudelaire, « Hymne à la Beauté »"},
{t:'l', k:'욕망 짝사랑', fr:"Viens sur mon cœur, âme cruelle et sourde,", ko:"내 가슴 위로 오라, 잔인하고 귀먹은 영혼이여.", by:"Charles Baudelaire, « Le Léthé »"},
{t:'l', k:'죽음 연인', fr:"Nous aurons des lits pleins d’odeurs légères,/Des divans profonds comme des tombeaux,", ko:"우리에게는 은은한 향기 가득한 침대가,/무덤처럼 깊은 소파가 있으리라.", by:"Charles Baudelaire, « La Mort des amants »"},
{t:'l', k:'죽음', fr:"Alors, ô ma beauté ! dites à la vermine/Qui vous mangera de baisers,", ko:"그때, 오 나의 아름다운 이여! 입맞춤으로/당신을 먹어 치울 구더기에게 말해 주오.", by:"Charles Baudelaire, « Une charogne »"},
{t:'l', k:'맹세', fr:"Aimons toujours ! Aimons encore !/Quand l’amour s’en va, l’espoir fuit.", ko:"언제나 사랑하자! 또다시 사랑하자!/사랑이 떠나면 희망도 달아나니.", by:"Victor Hugo, « Aimons toujours ! Aimons encore ! »"},
{t:'l', k:'그리움 이별 죽음', fr:"Demain, dès l’aube, à l’heure où blanchit la campagne,/Je partirai. Vois-tu, je sais que tu m’attends.", ko:"내일, 새벽이 오면, 들판이 하얗게 밝아 올 때,/나는 떠나리라. 보렴, 네가 나를 기다리는 걸 알고 있단다.", by:"Victor Hugo, « Demain, dès l’aube »"},
{t:'l', k:'그리움', fr:"Rappelle-toi, quand l’Aurore craintive/Ouvre au Soleil son palais enchanté ;", ko:"기억해 다오, 수줍은 새벽이/태양에게 그 마법의 궁전을 열어 줄 때를.", by:"Alfred de Musset, « Rappelle-toi »"},
{t:'l', k:'그리움 이별', fr:"Ce soir, ma robe encore en est tout embaumée…/Respires-en sur moi l’odorant souvenir.", ko:"오늘 밤에도 내 옷에는 그 향기가 가득 배어 있어요…/내게서 그 향기로운 추억을 들이마셔요.", by:"Marceline Desbordes-Valmore, « Les Roses de Saadi »"},
{t:'l', k:'이별 연인', fr:"Vous aviez mon cœur,/Moi, j’avais le vôtre :", ko:"당신은 내 마음을 가졌고,/나는 당신의 마음을 가졌지요.", by:"Marceline Desbordes-Valmore, « Qu’en avez-vous fait ? »"},
{t:'l', k:'이별', fr:"N’écris pas. Je suis triste, et je voudrais m’éteindre.", ko:"편지하지 마세요. 나는 슬퍼서, 꺼져 버리고 싶어요.", by:"Marceline Desbordes-Valmore, « Les Séparés »"},
{t:"n", k:"슬픔", fr:"Le Poète est semblable au prince des nuées/Qui hante la tempête et se rit de l’archer ;", ko:"시인은 구름의 왕자와 같아/폭풍 속을 떠돌며 활 쏘는 이를 비웃는다.", by:"Charles Baudelaire, « L’Albatros »"},
{t:"n", k:"슬픔", fr:"Exilé sur le sol au milieu des huées,/Ses ailes de géant l’empêchent de marcher.", ko:"야유 속에 땅으로 쫓겨나니,/거인의 날개가 오히려 걸음을 막는다.", by:"Charles Baudelaire, « L’Albatros »"},
{t:"n", k:"밤", fr:"La Nature est un temple où de vivants piliers/Laissent parfois sortir de confuses paroles ;", ko:"자연은 하나의 신전, 살아 있는 기둥들이/이따금 알 수 없는 말을 흘려보낸다.", by:"Charles Baudelaire, « Correspondances »"},
{t:"n", k:"밤 슬픔", fr:"Il est amer et doux, pendant les nuits d’hiver,/D’écouter, près du feu qui palpite et qui fume,", ko:"쓰고도 달콤하다, 겨울밤에/떨리며 연기 나는 불 곁에서 귀 기울이는 일은.", by:"Charles Baudelaire, « La Cloche fêlée »"},
{t:"n", k:"슬픔", fr:"Moi, mon âme est fêlée,", ko:"나는, 내 영혼은 금이 갔다.", by:"Charles Baudelaire, « La Cloche fêlée »"},
{t:"n", k:"죽음 슬픔", fr:"— Et de longs corbillards, sans tambours ni musique,/Défilent lentement dans mon âme ;", ko:"— 그리고 북도 음악도 없는 긴 영구차들이/내 영혼 속을 천천히 지나간다.", by:"Charles Baudelaire, « Spleen »"},
{t:"n", k:"밤", fr:"Quand la terre est changée en un cachot humide,/Où l’Espérance, comme une chauve-souris,", ko:"땅이 축축한 감옥으로 변하고,/희망이 박쥐처럼 그 안을 맴돌 때,", by:"Charles Baudelaire, « Spleen »"},
{t:"n", k:"슬픔", fr:"Je suis comme le roi d’un pays pluvieux,/Riche, mais impuissant, jeune et pourtant très vieux,", ko:"나는 비 내리는 나라의 왕과 같다./부유하나 무력하고, 젊으나 몹시 늙은.", by:"Charles Baudelaire, « Spleen »"},
{t:"n", k:"슬픔", fr:"Le Printemps adorable a perdu son odeur !", ko:"사랑스러운 봄은 그 향기를 잃었다!", by:"Charles Baudelaire, « Le Goût du néant »"},
{t:"n", k:"슬픔", fr:"Résigne-toi, mon cœur ; dors ton sommeil de brute.", ko:"체념하라, 내 마음이여. 짐승의 잠을 자거라.", by:"Charles Baudelaire, « Le Goût du néant »"},
{t:"nl", k:"슬픔 짝사랑", fr:"J’aime de vos longs yeux la lumière verdâtre,/Douce beauté, mais tout aujourd’hui m’est amer,", ko:"그대의 긴 눈에 어린 푸르스름한 빛을 사랑하오,/다정한 이여, 그러나 오늘은 모든 것이 쓰구려.", by:"Charles Baudelaire, « Chant d’automne »"},
{t:"n", k:"죽음", fr:"Horloge ! dieu sinistre, effrayant, impassible,", ko:"시계여! 불길하고 무섭고 냉정한 신이여,", by:"Charles Baudelaire, « L’Horloge »"},
{t:"n", k:"죽음", fr:"Remember ! Souviens-toi ! prodigue ! Esto memor !", ko:"기억하라! 잊지 마라! 낭비하는 자여! 기억하라!", by:"Charles Baudelaire, « L’Horloge »"},
{t:"n", k:"죽음", fr:"Ô Mort, vieux capitaine, il est temps ! levons l’ancre !", ko:"오 죽음이여, 늙은 선장이여, 때가 되었다! 닻을 올리자!", by:"Charles Baudelaire, « Le Voyage »"},
{t:"n", k:"죽음 밤", fr:"Plonger au fond du gouffre, Enfer ou Ciel, qu’importe ?/Au fond de l’Inconnu pour trouver du nouveau !", ko:"심연 깊이 뛰어들자, 지옥이든 천국이든 무슨 상관이랴?/새로운 것을 찾아 미지의 밑바닥으로!", by:"Charles Baudelaire, « Le Voyage »"},
{t:"n", k:"슬픔", fr:"Amer savoir, celui qu’on tire du voyage !", ko:"쓰디쓴 앎이여, 여행에서 얻는 그것은!", by:"Charles Baudelaire, « Le Voyage »"},
{t:"n", k:"죽음", fr:"C’est la Mort qui console, hélas ! et qui fait vivre ;", ko:"위로하는 것은 죽음이다, 아아! 살게 하는 것도.", by:"Charles Baudelaire, « La Mort des pauvres »"},
{t:"n", k:"밤", fr:"Voici le soir charmant, ami du criminel ;", ko:"여기 매혹적인 저녁이 온다, 죄인의 벗이.", by:"Charles Baudelaire, « Le Crépuscule du soir »"},
{t:"n", k:"밤 죽음", fr:"Vois se pencher les défuntes Années,/Sur les balcons du ciel, en robes surannées ;", ko:"보라, 죽은 세월들이 낡은 옷을 입고/하늘의 발코니에 몸을 기울이는 것을.", by:"Charles Baudelaire, « Recueillement »"},
{t:"nl", k:"밤 죽음 연인", fr:"Et, comme un long linceul traînant à l’Orient,/Entends, ma chère, entends la douce Nuit qui marche.", ko:"동쪽으로 끌리는 긴 수의처럼,/들어 보오, 그대여, 다정한 밤이 걸어오는 소리를.", by:"Charles Baudelaire, « Recueillement »"},
{t:"l", k:"금지 죽음", fr:"Comme les anges à l’œil fauve,/Je reviendrai dans ton alcôve", ko:"황갈색 눈의 천사들처럼/나는 네 침실로 돌아오리라.", by:"Charles Baudelaire, « Le Revenant »"},
{t:"l", k:"죽음", fr:"Lorsque tu dormiras, ma belle ténébreuse,/Au fond d’un monument construit en marbre noir,", ko:"나의 어둡고 아름다운 이여, 그대가/검은 대리석 무덤 깊이 잠들 때,", by:"Charles Baudelaire, « Remords posthume »"},
{t:"l", k:"연인", fr:"Viens, mon beau chat, sur mon cœur amoureux ;", ko:"오렴, 나의 아름다운 고양이야, 사랑에 빠진 내 가슴 위로.", by:"Charles Baudelaire, « Le Chat »"},
{t:"l", k:"욕망", fr:"Quand, les deux yeux fermés, en un soir chaud d’automne,/Je respire l’odeur de ton sein chaleureux,", ko:"따스한 가을 저녁, 두 눈을 감고/그대 뜨거운 가슴의 향기를 들이마실 때,", by:"Charles Baudelaire, « Parfum exotique »"},
{t:"l", k:"욕망", fr:"Ô toison, moutonnant jusque sur l’encolure !", ko:"오 목덜미까지 물결치는 머리칼이여!", by:"Charles Baudelaire, « La Chevelure »"},
{t:"l", k:"욕망", fr:"Que j’aime voir, chère indolente,/De ton corps si beau,", ko:"얼마나 좋은지, 나른한 그대여,/그토록 아름다운 그대 몸을 보는 것이.", by:"Charles Baudelaire, « Le Serpent qui danse »"},
{t:"l", k:"연인 그리움", fr:"Les soirs illuminés par l’ardeur du charbon,/Et les soirs au balcon, voilés de vapeurs roses.", ko:"석탄 불빛에 환하던 저녁들,/장밋빛 안개에 싸인 발코니의 저녁들.", by:"Charles Baudelaire, « Le Balcon »"},
{t:"l", k:"맹세 그리움", fr:"Ces serments, ces parfums, ces baisers infinis,/Renaîtront-ils d’un gouffre interdit à nos sondes,", ko:"그 맹세들, 그 향기들, 그 끝없는 입맞춤들은/우리가 닿을 수 없는 심연에서 다시 태어날까.", by:"Charles Baudelaire, « Le Balcon »"},
{t:"n", k:"밤", fr:"Voici venir les temps où vibrant sur sa tige/Chaque fleur s’évapore ainsi qu’un encensoir ;", ko:"줄기 위에서 떨며 꽃마다/향로처럼 향을 피워 올리는 때가 온다.", by:"Charles Baudelaire, « Harmonie du soir »"},
{t:"nl", k:"밤 그리움", fr:"Valse mélancolique et langoureux vertige !", ko:"우울한 왈츠, 나른한 현기증이여!", by:"Charles Baudelaire, « Harmonie du soir »"},
{t:"l", k:"연인 욕망", fr:"Là, tout n’est qu’ordre et beauté,/Luxe, calme et volupté.", ko:"그곳에선 모든 것이 질서와 아름다움,/호사와 고요와 쾌락뿐.", by:"Charles Baudelaire, « L’Invitation au voyage »"},
{t:"l", k:"이별 짝사랑", fr:"Un éclair… puis la nuit ! — Fugitive beauté/Dont le regard m’a fait soudainement renaître,", ko:"번개 한 줄기… 그리고 밤! — 스쳐 간 아름다움이여,/그 눈길이 나를 문득 다시 태어나게 했건만.", by:"Charles Baudelaire, « À une passante »"},
{t:"l", k:"이별", fr:"Ailleurs, bien loin d’ici ! trop tard ! jamais peut-être !", ko:"다른 곳에서, 아주 멀리서! 너무 늦게! 어쩌면 영영!", by:"Charles Baudelaire, « À une passante »"},
{t:"l", k:"금지", fr:"Infâme à qui je suis lié/Comme le forçat à la chaîne,", ko:"죄수가 사슬에 묶이듯/내가 묶여 있는 파렴치한 이여.", by:"Charles Baudelaire, « Le Vampire »"},
{t:"l", k:"금지 밤", fr:"Le soleil s’est couvert d’un crêpe. Comme lui,/Ô Lune de ma vie ! emmitoufle-toi d’ombre ;", ko:"태양이 검은 상장을 둘렀다. 그처럼/오 내 삶의 달이여! 그림자로 몸을 감싸라.", by:"Charles Baudelaire, « Le Possédé »"},
{t:"l", k:"금지", fr:"Ô mon cher Belzébuth, je t’adore !", ko:"오 나의 사랑하는 베엘제불이여, 너를 숭배한다!", by:"Charles Baudelaire, « Le Possédé »"},
{t:"l", k:"금지", fr:"De Satan ou de Dieu, qu’importe ? Ange ou Sirène,", ko:"사탄에게서 왔든 신에게서 왔든 무슨 상관이랴? 천사든 세이렌이든,", by:"Charles Baudelaire, « Hymne à la Beauté »"},
{t:"l", k:"욕망 금지", fr:"Bizarre déité, brune comme les nuits,", ko:"밤처럼 검은, 기이한 여신이여,", by:"Charles Baudelaire, « Sed non satiata »"},
{t:"nl", k:"죽음 짝사랑", fr:"Je veux dormir ! dormir plutôt que vivre !", ko:"잠들고 싶다! 사느니 차라리 잠들고 싶다!", by:"Charles Baudelaire, « Le Léthé »"},
{t:"l", k:"욕망", fr:"La très-chère était nue, et, connaissant mon cœur,/Elle n’avait gardé que ses bijoux sonores,", ko:"사랑하는 이는 벗고 있었다. 내 마음을 알기에/소리 나는 보석만을 걸치고 있었다.", by:"Charles Baudelaire, « Les Bijoux »"},
{t:"l", k:"죽음 맹세", fr:"Et plus tard un Ange, entr’ouvrant les portes,/Viendra ranimer, fidèle et joyeux,/Les miroirs ternis et les flammes mortes.", ko:"그리고 훗날 한 천사가 문을 살며시 열고/충실하고 기쁘게 와서 되살리리라,/흐려진 거울과 꺼진 불꽃을.", by:"Charles Baudelaire, « La Mort des amants »"},
{t:"n", k:"슬픔", fr:"Je suis la plaie et le couteau !/Je suis le soufflet et la joue !", ko:"나는 상처이자 칼이다!/나는 따귀이자 뺨이다!", by:"Charles Baudelaire, « L’Héautontimorouménos »"},
{t:"n", k:"죽음", fr:"Mon âme est un tombeau que, mauvais cénobite,/Depuis l’éternité je parcours et j’habite ;", ko:"내 영혼은 하나의 무덤, 나쁜 수도사인 나는/영원부터 그 안을 거닐며 산다.", by:"Charles Baudelaire, « Le Mauvais Moine »"},
{t:"n", k:"죽음", fr:"L’Art est long et le Temps est court.", ko:"예술은 길고 시간은 짧다.", by:"Charles Baudelaire, « Le Guignon »"},
{t:"n", k:"밤", fr:"Maint joyau dort enseveli/Dans les ténèbres et l’oubli,", ko:"수많은 보석이 묻힌 채 잠들어 있다/어둠과 망각 속에.", by:"Charles Baudelaire, « Le Guignon »"},
{t:"n", k:"슬픔", fr:"Rembrandt, triste hôpital tout rempli de murmures,/Et d’un grand crucifix décoré seulement,", ko:"렘브란트, 웅얼거림으로 가득한 슬픈 병원,/커다란 십자가 하나로만 꾸며진 곳.", by:"Charles Baudelaire, « Les Phares »"},
{t:"l", k:"죽음 맹세", fr:"Que j’ai gardé la forme et l’essence divine/De mes amours décomposés !", ko:"나는 썩어 버린 내 사랑의/형상과 신성한 본질을 간직했노라!", by:"Charles Baudelaire, « Une charogne »"},
{t:"n", k:"죽음 슬픔", fr:"Ô douleur ! ô douleur ! Le Temps mange la vie,", ko:"오 고통이여! 오 고통이여! 시간이 삶을 먹어 치운다.", by:"Charles Baudelaire, « L’Ennemi »"},
{t:"n", k:"슬픔", fr:"Ange plein de gaieté, connaissez-vous l’angoisse,", ko:"기쁨 가득한 천사여, 그대는 고뇌를 아는가.", by:"Charles Baudelaire, « Réversibilité »"},
{t:"l", k:"죽음 금지", fr:"Je serai ton cercueil, aimable pestilence !", ko:"내가 너의 관이 되리라, 사랑스러운 역병이여!", by:"Charles Baudelaire, « Le Flacon »"},
{t:"l", k:"짝사랑", fr:"Laissez, laissez mon cœur s’enivrer d’un mensonge,", ko:"내버려 두오, 내 마음이 거짓에 취하도록.", by:"Charles Baudelaire, « Semper eadem »"},
{t:"l", k:"연인", fr:"Tes beaux yeux sont las, pauvre amante !", ko:"네 고운 눈이 지쳤구나, 가엾은 연인이여!", by:"Charles Baudelaire, « Le Jet d’eau »"},
{t:"l", k:"그리움", fr:"Mais le vert paradis des amours enfantines,", ko:"그러나 어린 날 사랑의 푸른 낙원은,", by:"Charles Baudelaire, « Moesta et errabunda »"},
{t:"n", k:"슬픔", fr:"Je sais que la douleur est la noblesse unique", ko:"나는 안다, 고통만이 유일한 고귀함임을.", by:"Charles Baudelaire, « Bénédiction »"},
{t:"nl", k:"밤 금지", fr:"Ô Satan, prends pitié de ma longue misère !", ko:"오 사탄이여, 나의 긴 비참을 불쌍히 여기소서!", by:"Charles Baudelaire, « Les Litanies de Satan »"},
{t:"n", k:"밤", fr:"Sans cesse à mes côtés s’agite le Démon ;", ko:"쉴 새 없이 내 곁에서 악마가 꿈틀댄다.", by:"Charles Baudelaire, « La Destruction »"},
{t:"nl", k:"슬픔 금지", fr:"— Ah ! Seigneur ! donnez-moi la force et le courage/De contempler mon cœur et mon corps sans dégoût !", ko:"— 아! 주여! 제게 힘과 용기를 주소서,/역겨움 없이 제 마음과 몸을 바라볼 수 있도록!", by:"Charles Baudelaire, « Un voyage à Cythère »"},
{t:"l", k:"그리움", fr:"Andromaque, je pense à vous !", ko:"안드로마케여, 그대를 생각하오!", by:"Charles Baudelaire, « Le Cygne »"},
{t:"n", k:"슬픔", fr:"Paris change ! mais rien dans ma mélancolie/N’a bougé !", ko:"파리는 변한다! 그러나 내 우울 속에서는/아무것도 움직이지 않았다!", by:"Charles Baudelaire, « Le Cygne »"},
{t:"l", k:"짝사랑", fr:"Mon cœur est un palais flétri par la cohue ;", ko:"내 마음은 군중에게 짓밟혀 시든 궁전이다.", by:"Charles Baudelaire, « Causerie »"},
{t:"l", k:"욕망 금지", fr:"Que m’importe que tu sois sage ?/Sois belle ! et sois triste !", ko:"네가 정숙한들 내게 무슨 상관이랴?/아름다워라! 그리고 슬퍼하라!", by:"Charles Baudelaire, « Madrigal triste »"},
{t:"n", k:"슬픔 죽음", fr:"Et je m’en vais/Au vent mauvais/Qui m’emporte/Deçà, delà,/Pareil à la/Feuille morte.", ko:"그리고 나는 간다/나를 데려가는/궂은 바람에 실려/이리저리,/낙엽처럼.", by:"Paul Verlaine, « Chanson d’automne »"},
{t:"n", k:"슬픔", fr:"Tout suffocant/Et blême, quand/Sonne l’heure,/Je me souviens/Des jours anciens/Et je pleure ;", ko:"숨 막히고/창백하게, 종이/울릴 때면,/나는 지난날을/떠올리며/운다.", by:"Paul Verlaine, « Chanson d’automne »"},
{t:"nl", k:"슬픔 짝사랑", fr:"C’est bien la pire peine/De ne savoir pourquoi/Sans amour et sans haine/Mon cœur a tant de peine !", ko:"가장 큰 괴로움은/이유를 모른다는 것,/사랑도 미움도 없이/내 마음이 이토록 아프다니!", by:"Paul Verlaine, « Il pleure dans mon cœur »"},
{t:"l", k:"그리움", fr:"Son regard est pareil au regard des statues,", ko:"그녀의 눈길은 조각상의 눈길과 같다.", by:"Paul Verlaine, « Mon rêve familier »"},
{t:"l", k:"그리움", fr:"Est-elle brune, blonde ou rousse ? — Je l’ignore.", ko:"그녀는 갈색 머리일까, 금발일까, 붉은 머리일까? — 나는 모른다.", by:"Paul Verlaine, « Mon rêve familier »"},
{t:"l", k:"연인", fr:"Votre âme est un paysage choisi/Que vont charmant masques et bergamasques", ko:"그대의 영혼은 고른 풍경,/가면과 베르가마스크 춤꾼들이 홀리며 지나가는.", by:"Paul Verlaine, « Clair de lune »"},
{t:"l", k:"이별", fr:"Tels ils marchaient dans les avoines folles,/Et la nuit seule entendit leurs paroles.", ko:"그렇게 그들은 들귀리 사이를 걸었고,/밤만이 그들의 말을 들었다.", by:"Paul Verlaine, « Colloque sentimental »"},
{t:"l", k:"이별 그리움", fr:"— Te souvient-il de notre extase ancienne ?/— Pourquoi voulez-vous donc qu’il m’en souvienne ?", ko:"— 우리의 옛 황홀을 기억하오?/— 어째서 내가 그걸 기억하길 바라나요?", by:"Paul Verlaine, « Colloque sentimental »"},
{t:"l", k:"연인", fr:"Ne le déchirez pas avec vos deux mains blanches/Et qu’à vos yeux si beaux l’humble présent soit doux.", ko:"그대의 하얀 두 손으로 찢지 마오./그 고운 눈에 이 소박한 선물이 다정하기를.", by:"Paul Verlaine, « Green »"},
{t:"l", k:"연인", fr:"J’arrive tout couvert encore de rosée/Que le vent du matin vient glacer à mon front.", ko:"나는 아직 이슬에 온통 젖은 채 왔소,/아침 바람이 내 이마에서 얼려 놓은 이슬에.", by:"Paul Verlaine, « Green »"},
{t:"n", k:"슬픔", fr:"Le ciel est, par-dessus le toit,/Si bleu, si calme !", ko:"하늘은 지붕 너머로/그토록 푸르고, 그토록 고요하다!", by:"Paul Verlaine, « Le ciel est, par-dessus le toit »"},
{t:"nl", k:"슬픔 짝사랑", fr:"Les roses étaient toutes rouges,/Et les lierres étaient tout noirs.", ko:"장미는 온통 붉었고,/담쟁이는 온통 검었다.", by:"Paul Verlaine, « Spleen »"},
{t:"l", k:"짝사랑 이별", fr:"Je crains toujours, — ce qu’est d’attendre !/Quelque fuite atroce de vous.", ko:"나는 늘 두렵다, — 기다린다는 건 이런 것!/그대가 끔찍하게 달아나 버릴까.", by:"Paul Verlaine, « Spleen »"},
{t:"l", k:"그리움 연인", fr:"Ah ! les premières fleurs, qu’elles sont parfumées !/Et qu’il bruit avec un murmure charmant/Le premier oui qui sort de lèvres bien-aimées !", ko:"아! 첫 꽃들은 얼마나 향기로운지!/사랑하는 입술에서 흘러나온 첫 '네'는/얼마나 다정하게 속삭이는지!", by:"Paul Verlaine, « Nevermore »"},
{t:"n", k:"밤 죽음", fr:"Un grand sommeil noir/Tombe sur ma vie :/Dormez, tout espoir,/Dormez, toute envie !", ko:"크고 검은 잠이/내 삶 위로 떨어진다./잠들어라, 모든 희망이여,/잠들어라, 모든 바람이여!", by:"Paul Verlaine, « Un grand sommeil noir »"},
{t:"l", k:"맹세", fr:"Mon Dieu m’a dit : Mon fils, il faut m’aimer.", ko:"나의 하느님이 말씀하셨다. 아들아, 너는 나를 사랑해야 한다.", by:"Paul Verlaine, « Sagesse »"},
{t:"l", k:"욕망", fr:"C’est l’extase langoureuse,/C’est la fatigue amoureuse,", ko:"이것은 나른한 황홀,/이것은 사랑의 피로.", by:"Paul Verlaine, « C’est l’extase langoureuse »"},
{t:"l", k:"연인", fr:"La lune blanche/Luit dans les bois ;", ko:"하얀 달이/숲속에 빛난다.", by:"Paul Verlaine, « La lune blanche »"},
{t:"n", k:"죽음", fr:"C’est un trou de verdure où chante une rivière,", ko:"강물이 노래하는 푸른 골짜기.", by:"Arthur Rimbaud, « Le Dormeur du val »"},
{t:"n", k:"죽음", fr:"Les parfums ne font pas frissonner sa narine ;", ko:"향기에도 그의 콧날은 떨리지 않는다.", by:"Arthur Rimbaud, « Le Dormeur du val »"},
{t:"nl", k:"죽음 밤 짝사랑", fr:"Sur l’onde calme et noire où dorment les étoiles/La blanche Ophélia flotte comme un grand lys,", ko:"별들이 잠든 고요하고 검은 물결 위로/하얀 오필리아가 커다란 백합처럼 떠간다.", by:"Arthur Rimbaud, « Ophélie »"},
{t:"nl", k:"죽음", fr:"Ô pâle Ophélia ! belle comme la neige !/Oui tu mourus, enfant, par un fleuve emporté !", ko:"오 창백한 오필리아여! 눈처럼 아름다운 이여!/그래, 너는 죽었지, 아이야, 강물에 휩쓸려!", by:"Arthur Rimbaud, « Ophélie »"},
{t:"l", k:"연인", fr:"Et j’irai loin, bien loin, comme un bohémien,/Par la Nature, — heureux comme avec une femme.", ko:"나는 멀리, 아주 멀리 가리라, 떠돌이처럼,/자연 속으로, — 한 여인과 함께인 듯 행복하게.", by:"Arthur Rimbaud, « Sensation »"},
{t:"l", k:"짝사랑 연인", fr:"On n’est pas sérieux, quand on a dix-sept ans.", ko:"열일곱 살에는 진지할 수 없는 법.", by:"Arthur Rimbaud, « Roman »"},
{t:"n", k:"슬픔", fr:"Mais, vrai, j’ai trop pleuré ! Les Aubes sont navrantes.", ko:"그러나 정말, 나는 너무 울었다! 새벽은 가슴 아프다.", by:"Arthur Rimbaud, « Le Bateau ivre »"},
{t:"n", k:"죽음", fr:"Ô que ma quille éclate ! Ô que j’aille à la mer !", ko:"오 내 용골이여 부서져라! 오 나는 바다로 가리라!", by:"Arthur Rimbaud, « Le Bateau ivre »"},
{t:"n", k:"슬픔", fr:"Oisive jeunesse/À tout asservie,/Par délicatesse/J’ai perdu ma vie.", ko:"모든 것에 매인/한가한 젊음이여,/여린 마음 탓에/나는 내 삶을 잃었다.", by:"Arthur Rimbaud, « Chanson de la plus haute tour »"},
{t:"l", k:"맹세", fr:"Elle est retrouvée./Quoi ? — L’Éternité./C’est la mer allée/Avec le soleil.", ko:"다시 찾았다./무엇을? — 영원을./그것은 태양과 함께/떠나간 바다.", by:"Arthur Rimbaud, « L’Éternité »"},
{t:"nl", k:"죽음 그리움", fr:"Et quand j’arriverai, je mettrai sur ta tombe/Un bouquet de houx vert et de bruyère en fleur.", ko:"그리고 도착하면, 네 무덤 위에 놓으리라/푸른 호랑가시나무와 꽃 핀 히스 한 다발을.", by:"Victor Hugo, « Demain, dès l’aube »"},
{t:"n", k:"슬픔", fr:"Seul, inconnu, le dos courbé, les mains croisées,/Triste, et le jour pour moi sera comme la nuit.", ko:"홀로, 아무도 모르게, 등을 굽히고 손을 모은 채,/슬프게. 내게 낮은 밤과 같으리라.", by:"Victor Hugo, « Demain, dès l’aube »"},
{t:"n", k:"죽음", fr:"Oh ! combien de marins, combien de capitaines/Qui sont partis joyeux pour des courses lointaines,", ko:"오! 얼마나 많은 선원과 선장들이/먼 항해를 향해 기쁘게 떠났던가.", by:"Victor Hugo, « Oceano Nox »"},
{t:"n", k:"슬픔 죽음", fr:"J’ai bien assez vécu, puisque dans mes douleurs/Je marche sans trouver de bras qui me secourent,", ko:"나는 충분히 살았다. 고통 속을 걸어도/나를 붙잡아 줄 팔 하나 찾지 못하니.", by:"Victor Hugo, « Veni, vidi, vixi »"},
{t:"n", k:"밤", fr:"Quel dieu, quel moissonneur de l’éternel été/Avait, en s’en allant, négligemment jeté/Cette faucille d’or dans le champ des étoiles.", ko:"어떤 신이, 영원한 여름의 어떤 추수꾼이/떠나면서 무심히 던져 두었나/별들의 들판에 이 황금 낫을.", by:"Victor Hugo, « Booz endormi »"},
{t:"l", k:"욕망 연인", fr:"Puisque j’ai mis ma lèvre à ta coupe encor pleine ;", ko:"아직 가득한 그대의 잔에 내 입술을 대었으니.", by:"Victor Hugo, « Puisque j’ai mis ma lèvre »"},
{t:"n", k:"죽음", fr:"Je vis cette faucheuse. Elle était dans son champ.", ko:"나는 그 낫 든 여인을 보았다. 그녀는 제 들판에 있었다.", by:"Victor Hugo, « Mors »"},
{t:"n", k:"죽음", fr:"L’œil était dans la tombe et regardait Caïn.", ko:"눈은 무덤 속에 있었고, 카인을 바라보고 있었다.", by:"Victor Hugo, « La Conscience »"},
{t:"nl", k:"밤 죽음 그리움", fr:"Dans la nuit du Tombeau, Toi qui m’as consolé,/Rends-moi le Pausilippe et la mer d’Italie,", ko:"무덤의 밤 속에서 나를 위로해 준 그대여,/내게 포실리포와 이탈리아의 바다를 돌려다오.", by:"Gérard de Nerval, « El Desdichado »"},
{t:"l", k:"그리움", fr:"La Treizième revient… C’est encor la première ;", ko:"열세 번째 여인이 돌아온다… 그녀는 여전히 첫 번째 여인이다.", by:"Gérard de Nerval, « Artémis »"},
{t:"l", k:"그리움", fr:"Il est un air pour qui je donnerais/Tout Rossini, tout Mozart et tout Weber,", ko:"하나의 노래가 있다, 그것을 위해서라면 나는 내주리라/로시니도, 모차르트도, 베버도 전부.", by:"Gérard de Nerval, « Fantaisie »"},
{t:"l", k:"그리움", fr:"Que, dans une autre existence peut-être,/J’ai déjà vue… — et dont je me souviens !", ko:"어쩌면 다른 생에서/이미 보았던… — 그리고 기억하는 그 여인!", by:"Gérard de Nerval, « Fantaisie »"},
{t:"n", k:"죽음 밤", fr:"Ainsi, toujours poussés vers de nouveaux rivages,/Dans la nuit éternelle emportés sans retour,", ko:"그렇게, 늘 새로운 기슭으로 떠밀리며/영원한 밤 속으로 돌아올 길 없이 실려 가니,", by:"Alphonse de Lamartine, « Le Lac »"},
{t:"l", k:"연인", fr:"Laissez-nous savourer les rapides délices/Des plus beaux de nos jours !", ko:"우리 생애 가장 아름다운 날들의/덧없는 기쁨을 맛보게 해 다오!", by:"Alphonse de Lamartine, « Le Lac »"},
{t:"l", k:"연인 맹세", fr:"Aimons donc, aimons donc ! de l’heure fugitive,/Hâtons-nous, jouissons !", ko:"그러니 사랑하자, 사랑하자! 달아나는 시간을/서둘러 누리자!", by:"Alphonse de Lamartine, « Le Lac »"},
{t:"n", k:"슬픔", fr:"Que me font ces vallons, ces palais, ces chaumières,/Vains objets dont pour moi le charme est envolé ?", ko:"이 골짜기, 이 궁전, 이 초가집들이 내게 무엇이랴,/내게서 매력이 날아가 버린 헛된 것들이.", by:"Alphonse de Lamartine, « L’Isolement »"},
{t:"n", k:"슬픔", fr:"Salut ! bois couronnés d’un reste de verdure !", ko:"잘 있거라! 남은 푸르름을 관처럼 쓴 숲이여!", by:"Alphonse de Lamartine, « L’Automne »"},
{t:"n", k:"슬픔", fr:"Le seul bien qui me reste au monde/Est d’avoir quelquefois pleuré.", ko:"이 세상에 내게 남은 단 하나의 보물은/이따금 울어 보았다는 것.", by:"Alfred de Musset, « Tristesse »"},
{t:"l", k:"연인", fr:"Poète, prends ton luth et me donne un baiser ;", ko:"시인이여, 류트를 들고 내게 입 맞춰 다오.", by:"Alfred de Musset, « La Nuit de mai »"},
{t:"n", k:"슬픔", fr:"Les plus désespérés sont les chants les plus beaux,/Et j’en sais d’immortels qui sont de purs sanglots.", ko:"가장 절망적인 노래가 가장 아름답다./나는 순전한 흐느낌뿐인 불멸의 노래들을 안다.", by:"Alfred de Musset, « La Nuit de mai »"},
{t:"l", k:"그리움", fr:"Un souvenir heureux est peut-être sur terre/Plus vrai que le bonheur.", ko:"행복한 추억은 어쩌면 이 땅 위에서/행복보다 더 참된 것.", by:"Alfred de Musset, « Souvenir »"},
{t:"l", k:"이별 맹세", fr:"Rappelle-toi, lorsque les destinées/M’auront de toi pour jamais séparé,", ko:"기억해 다오, 운명이/나를 그대에게서 영영 떼어 놓을 때.", by:"Alfred de Musset, « Rappelle-toi »"},
{t:"n", k:"죽음", fr:"Mes chers amis, quand je mourrai,/Plantez un saule au cimetière.", ko:"사랑하는 벗들이여, 내가 죽거든/묘지에 버드나무 한 그루를 심어 주게.", by:"Alfred de Musset, « Lucie »"},
{t:"nl", k:"죽음", fr:"Ô vraiment marâtre Nature,/Puisqu’une telle fleur ne dure/Que du matin jusques au soir !", ko:"오 참으로 매정한 자연이여,/이런 꽃이 고작/아침부터 저녁까지만 피다니!", by:"Pierre de Ronsard, « Ode à Cassandre »"},
{t:"l", k:"연인 그리움", fr:"Quand vous serez bien vieille, au soir, à la chandelle,/Assise auprès du feu, dévidant et filant,", ko:"그대가 아주 늙어, 저녁 촛불 아래/불가에 앉아 실을 감고 자을 때,", by:"Pierre de Ronsard, « Quand vous serez bien vieille »"},
{t:"nl", k:"죽음", fr:"Je serai sous la terre et fantôme sans os :", ko:"나는 땅 아래 뼈 없는 유령이 되어 있으리라.", by:"Pierre de Ronsard, « Quand vous serez bien vieille »"},
{t:"l", k:"죽음 이별", fr:"Pour obsèques reçois mes larmes et mes pleurs,/Ce vase plein de lait, ce panier plein de fleurs,", ko:"장례 대신 내 눈물과 울음을 받아 다오,/우유 가득한 이 그릇과 꽃 가득한 이 바구니를.", by:"Pierre de Ronsard, « Sur la mort de Marie »"},
{t:"l", k:"죽음", fr:"Et des amours desquelles nous parlons,/Quand serons morts, n’en sera plus nouvelle :", ko:"우리가 이야기하는 이 사랑도/우리가 죽고 나면 아무 소식도 남지 않으리.", by:"Pierre de Ronsard, « Je vous envoie un bouquet »"},
{t:"n", k:"죽음", fr:"Je n’ai plus que les os, un squelette je semble,", ko:"내게는 이제 뼈만 남아 해골처럼 보인다.", by:"Pierre de Ronsard, « Derniers vers »"},
{t:"l", k:"욕망 짝사랑", fr:"Tout à un coup je ris et je larmoie,", ko:"단숨에 나는 웃고 또 운다.", by:"Louise Labé, Sonnet VIII"},
{t:"l", k:"짝사랑", fr:"Ainsi Amour inconstamment me mène ;", ko:"이렇게 사랑은 변덕스럽게 나를 이끈다.", by:"Louise Labé, Sonnet VIII"},
{t:"l", k:"욕망", fr:"Donne m’en un de tes plus savoureux,/Donne m’en un de tes plus amoureux :", ko:"가장 달콤한 입맞춤 하나를 주오,/가장 사랑 가득한 입맞춤 하나를 주오.", by:"Louise Labé, Sonnet XVIII"},
{t:"l", k:"죽음 맹세", fr:"Prierai la Mort noircir mon plus clair jour.", ko:"죽음에게 빌리라, 내 가장 밝은 날을 검게 물들여 달라고.", by:"Louise Labé, Sonnet XIV"},
{t:"l", k:"짝사랑", fr:"Ô beaux yeux bruns, ô regards détournés,", ko:"오 아름다운 갈색 눈이여, 오 돌려 버린 눈길이여,", by:"Louise Labé, Sonnet II"},
{t:"l", k:"연인", fr:"J’ai voulu ce matin te rapporter des roses ;", ko:"오늘 아침 너에게 장미를 가져다주고 싶었어.", by:"Marceline Desbordes-Valmore, « Les Roses de Saadi »"},
{t:"l", k:"이별", fr:"Les nœuds trop serrés n’ont pu les contenir.", ko:"너무 꽉 묶은 매듭이 그것들을 붙잡지 못했지.", by:"Marceline Desbordes-Valmore, « Les Roses de Saadi »"},
{t:"l", k:"이별 그리움", fr:"Les beaux étés sans toi, c’est la nuit sans flambeau.", ko:"너 없는 아름다운 여름은 횃불 없는 밤이야.", by:"Marceline Desbordes-Valmore, « Les Séparés »"},
{t:"n", k:"죽음", fr:"Frères humains qui après nous vivez,/N’ayez les cœurs contre nous endurcis,", ko:"우리 뒤에 살아갈 인간 형제들이여,/우리를 향해 마음을 굳게 닫지 마오.", by:"François Villon, « Ballade des pendus »"},
{t:"n", k:"죽음", fr:"Mais priez Dieu que tous nous veuille absoudre !", ko:"다만 하느님께 빌어 주오, 우리 모두를 용서해 주시기를!", by:"François Villon, « Ballade des pendus »"},
{t:"n", k:"슬픔", fr:"La chair est triste, hélas ! et j’ai lu tous les livres.", ko:"육체는 슬프다, 아아! 그리고 나는 모든 책을 읽었다.", by:"Stéphane Mallarmé, « Brise marine »"},
{t:"l", k:"그리움 밤", fr:"La lune s’attristait. Des séraphins en pleurs/Rêvant, l’archet aux doigts, dans le calme des fleurs", ko:"달이 슬퍼지고 있었다. 눈물 흘리는 세라핌들이/손가락에 활을 쥔 채, 고요한 꽃들 속에서 꿈꾸며", by:"Stéphane Mallarmé, « Apparition »"},
{t:"n", k:"죽음", fr:"Tel qu’en Lui-même enfin l’éternité le change,", ko:"마침내 영원이 그를 그 자신으로 바꾸어 놓듯,", by:"Stéphane Mallarmé, « Le Tombeau d’Edgar Poe »"},
{t:"n", k:"죽음", fr:"Gémir, pleurer, prier est également lâche.", ko:"신음하고, 울고, 비는 것은 모두 비겁하다.", by:"Alfred de Vigny, « La Mort du loup »"},
{t:"n", k:"죽음", fr:"Puis après, comme moi, souffre et meurs sans parler.", ko:"그런 다음, 나처럼, 말없이 견디다 죽어라.", by:"Alfred de Vigny, « La Mort du loup »"},
{t:"n", k:"죽음", fr:"Pleurez, doux alcyons ! ô vous, oiseaux sacrés,", ko:"울어라, 다정한 물총새들아! 오 너희 성스러운 새들아,", by:"André Chénier, « La Jeune Tarentine »"},
{t:"n", k:"죽음", fr:"Elle a vécu, Myrto, la jeune Tarentine.", ko:"그녀는 살다 갔다, 미르토, 타렌툼의 젊은 처녀는.", by:"André Chénier, « La Jeune Tarentine »"}
];
var TH = { '사랑': /amour|aim[eé]|charit|bien-aim|사랑/i, '죄': /péché|iniquit|transgress|souill|죄/, '죽음': /mort|poussi|sépulcre|fosse|죽|무덤|먼지/i, '슬픔': /trist|pleur|larme|douleur|gémi|afflig|슬프|슬퍼|눈물|울/i, '용서': /pardon|effac|lave|blanc|용서|씻|희어/i, '기도': /invoqu|prière|priez|기도|부르/i, '구원': /sauv|salut|repos|berger|vie éternelle|구원|생명|쉬게|목자/i };
var BOOKS = '창세기 창,출애굽기 출,레위기 레,민수기 민,신명기 신,여호수아 수,사사기 삿,룻기 룻,사무엘상 삼상,사무엘하 삼하,열왕기상 왕상,열왕기하 왕하,역대상 대상,역대하 대하,에스라 스,느헤미야 느,에스더 에,욥기 욥,시편 시,잠언 잠,전도서 전,아가 아,이사야 사,예레미야 렘,예레미야애가 애,에스겔 겔,다니엘 단,호세아 호,요엘 욜,아모스 암,오바댜 옵,요나 욘,미가 미,나훔 나,하박국 합,스바냐 습,학개 학,스가랴 슥,말라기 말,마태복음 마,마가복음 막,누가복음 눅,요한복음 요,사도행전 행,로마서 롬,고린도전서 고전,고린도후서 고후,갈라디아서 갈,에베소서 엡,빌립보서 빌,골로새서 골,데살로니가전서 살전,데살로니가후서 살후,디모데전서 딤전,디모데후서 딤후,디도서 딛,빌레몬서 몬,히브리서 히,야고보서 약,베드로전서 벧전,베드로후서 벧후,요한일서 요일,요한이서 요이,요한삼서 요삼,유다서 유,요한계시록 계'.split(',').map(function (s) { return s.split(' '); });
BOOKS[24].push('애가'); BOOKS[65].push('계시록'); BOOKS[18].push('시편');
function bookNo(s) {
s = s.replace(/\s+/g, '');
for (var i = 0; i < BOOKS.length; i++) if (BOOKS[i].indexOf(s) > -1) return i + 1;
for (i = 0; i < BOOKS.length; i++) if (s.length >= 2 && BOOKS[i][0].indexOf(s) === 0) return i + 1;
return 0;
}
function getJSON(u) {
return new Promise(function (ok, no) {
var done = false, t = setTimeout(function () { if (!done) { done = true; no(); } }, 7000);
fetch(u).then(function (r) { return r.json(); }).then(function (j) { if (!done) { done = true; clearTimeout(t); ok(j); } }, function () { if (!done) { done = true; clearTimeout(t); no(); } });
});
}
function pick(list, seed) { return list.length ? list[Math.abs(seed) % list.length] : null; }
/* 버전 50: 동성 구절 — "구절 동성." (전부) / "구절 동성 사랑." (같은 성끼리의 사랑·우정) / "구절 동성 금지." (금지·심판)
[책 번호, 장, 절, 세부] — 글은 성경(Louis Segond 1910 · 한글)에서 그때그때 불러와요 */
var SAME = [
[9, 18, 1, '사랑'], [9, 18, 3, '사랑'], [9, 20, 17, '사랑'], [9, 20, 41, '사랑'], [9, 20, 42, '사랑'], [10, 1, 26, '사랑'],
[8, 1, 14, '사랑'], [8, 1, 16, '사랑'], [8, 1, 17, '사랑'], [43, 13, 23, '사랑'],
[3, 18, 22, '금지'], [3, 20, 13, '금지'], [45, 1, 26, '금지'], [45, 1, 27, '금지'], [46, 6, 9, '금지'], [54, 1, 10, '금지'], [1, 19, 5, '금지'], [65, 1, 7, '금지']
];
function fetchRef(bn, ch, vn, cb) {
var API = 'https://api.getbible.net/v2/';
Promise.all([getJSON(API + 'ls1910/' + bn + '/' + ch + '.json'), getJSON(API + 'korean/' + bn + '/' + ch + '.json')]).then(function (r) {
function v(j) { var a = (j && j.verses) || []; for (var k = 0; k < a.length; k++) if (+a[k].verse === vn) return a[k].text.trim(); return ''; }
cb([v(r[0]) || '…', v(r[1]), (r[0].book_name || BOOKS[bn - 1][0]) + ' ' + ch + ':' + vn]);
}, function () { cb(['구절을 불러오지 못했어요', '', BOOKS[bn - 1][0] + ' ' + ch + ':' + vn]); });
}
function sameRef(sub, seed) { var l = SAME.filter(function (x) { return !sub || x[3] === sub; }); return pick(l.length ? l : SAME, seed); }

function quoteBox(kind, fr, ko, ref, lines) {
var b = el(kind === 'head' ? 'div' : kind === 'end' ? 'div' : 'blockquote', 'bp-q ' + (kind === 'head' ? 'bp-epi' : kind === 'end' ? 'bp-end' : 'bp-mid'));
var i = el('i'), e = el('em');
if (lines) { fr.split('/').forEach(function (l, n) { if (n) i.appendChild(el('br')); i.appendChild(document.createTextNode(l)); }); ko.split('/').forEach(function (l, n) { if (n) e.appendChild(el('br')); e.appendChild(document.createTextNode(l)); }); }
else { i.textContent = fr; e.textContent = ko; }
b.appendChild(i); b.appendChild(e); b.appendChild(el('small', '', ref + (kind === 'end' && !lines ? ' · AMEN' : '')));
return b;
}
function initialSVG(ch){var w=el('span','bp-ini');w.appendChild(el('b','',ch));return w}
function firstText(node) {
var w = document.createTreeWalker(node, NodeFilter.SHOW_TEXT, null), n;
while ((n = w.nextNode())) if (n.nodeValue.replace(/[\s ]/g, '')) return n;
return null;
}
function redQuotes(p) {
var w = document.createTreeWalker(p, NodeFilter.SHOW_TEXT, null), list = [], n;
while ((n = w.nextNode())) if (/[“"]/.test(n.nodeValue)) list.push(n);
list.forEach(function (t) {
var parts = t.nodeValue.split(/(“[^”]*”|"[^"]*")/); if (parts.length < 2) return;
var f = document.createDocumentFragment();
parts.forEach(function (x, i) { if (!x) return; if (i % 2) f.appendChild(el('span', 'bp-red', x)); else f.appendChild(document.createTextNode(x)); });
t.parentNode.replaceChild(f, t);
});
}

function run() {
if (document.body.id !== 'tt-body-page') return;
if (/^\/notice(\/|$)/.test(location.pathname)) return; /* 공지글(설명서)은 그대로 */
var c = document.querySelector('.article-content');
if (!c || document.querySelector('.protected-title') || c.dataset.bp) return;
(function (root) { if (!root || root.querySelector('.qsw')) return; var s = root.querySelector('.qs-site'); if (!s) return; var w = document.createElement('div'); w.className = 'qsw'; s.parentNode.insertBefore(w, s); var n = s; while (n) { var nx = n.nextSibling; w.appendChild(n); if (n.nodeType === 1 && n.classList.contains('qs-stack')) break; n = nx; } })(c);
if (c.querySelector('.qsw')) return;
if (c.querySelector('[data-rq-noskin]')) return;   /* 글쓰기에서 '📖 책장 끔'으로 둔 글은 성경 책장 꾸밈을 안 씌워요 */
if (document.documentElement.classList.contains('rq-prompt')) return;   /* 버전 56: 프롬프트 글은 공지처럼 심플 */   /* 버전 51: Q's sekai 프로필 글은 성경 책장 꾸밈을 안 해요 */
var ce = document.querySelector('.article-cate');   /* 버전 49: 사진 백업 카테고리(하위 포함)는 성경 책장 꾸밈을 안 해요 */
if (ce && window.RQ_INCAT && window.RQ_INCAT(ce.textContent)) return;
c.dataset.bp = '1';
document.documentElement.classList.add('bp-on');
var title = ((document.querySelector('.article-title') || {}).textContent || document.title).trim();
var catA = document.querySelector('.article-cate a'), cat = catA ? catA.textContent.trim() : '';
cat = cat.split('/').pop().trim(); if (!cat || cat === '분류없음') cat = 'Le Livre';
var num = +window.RQ_NUM || 0, R = num ? roman(num) : '✠';

/* 머리글 · 책 이름 · 제목 */
var top = document.createDocumentFragment(), rh = el('div', 'bp-rh');
rh.appendChild(el('span', '', cat.toUpperCase())); rh.appendChild(el('b', '', R)); rh.appendChild(el('span', '', title));
top.appendChild(rh); top.appendChild(el('div', 'bp-bn', cat.toUpperCase())); top.appendChild(el('div', 'bp-ti', title)); top.appendChild(el('div', 'bp-orn', '✠ ✠ ✠'));
var headSlot = el('div'); top.appendChild(headSlot);
c.insertBefore(top, c.firstChild);

/* 문단 번호 · 첫 글자 · 구절./시. */
function okP(p) { return !p.closest('[data-ke-type="moreLess"], blockquote, table, figure, li, .bp-q, .bp-rh, .rq-html'); }
/* 한 문단 안에서 줄바꿈(br)으로 나눈 줄도 각각 따로 세기 */
[].slice.call(c.querySelectorAll('p')).filter(okP).forEach(function (p) {
if (p.querySelector('img, iframe')) return;
var brs = [].slice.call(p.querySelectorAll('br'));
brs.forEach(function (br) {
var r = document.createRange(); r.setStart(p, 0); r.setEndBefore(br);
var np = p.cloneNode(false); np.appendChild(r.extractContents()); p.parentNode.insertBefore(np, p);
if (br.parentNode) br.parentNode.removeChild(br);
});
});
var ps = [].slice.call(c.querySelectorAll('p')).filter(okP);
var DIR = /^(구절|시)(?:\s+([^.。]+?))?\s*[.。]?$/;
var items = [], n = 0, ini = false;
ps.forEach(function (p) {
var txt = (p.textContent || '').replace(/ /g, ' ').trim();
var d = txt.match(DIR);
if (d && !p.querySelector('img')) { items.push({ p: p, dir: d }); return; }
if (!txt) return;
var ft = firstText(p);
if (txt.charAt(0) === '=' || txt.charAt(0) === '＝') { var f0 = firstText(p); if (f0) f0.nodeValue = f0.nodeValue.replace(/^[\s\u00a0]*[=＝]\s?/, ''); p.classList.add('bp-tr'); items.push({ p: p, text: true }); return; }
if (txt.charAt(0) === '~') { if (ft) ft.nodeValue = ft.nodeValue.replace(/^[\s ]*~\s?/, ''); items.push({ p: p, text: true }); return; }
n++; redQuotes(p); ft = firstText(p);
if (!ini && ft && n === 1) { ini = true;   /* 첫 문단 글자가 글자·숫자일 때만 큰 첫 글자(목판)를 만들어요 — 중간 문단엔 안 붙어요 */
var lead = ft.nodeValue.match(/^[\s ]*/)[0], ch = ft.nodeValue.charAt(lead.length);
if (/[가-힣A-Za-zÀ-ÿ0-9]/.test(ch)) { ft.nodeValue = lead + ft.nodeValue.slice(lead.length + 1); p.insertBefore(initialSVG(ch), p.firstChild); ini = true; items.push({ p: p, text: true }); return; }
}
var s = el('sup', 'bp-n', String(n)); var host = ft && ft.parentNode !== p ? ft.parentNode : p;
if (ft) host.insertBefore(s, ft); else p.insertBefore(s, p.firstChild);
items.push({ p: p, text: true });
});
var firstText_ = -1, lastText = -1;
items.forEach(function (it, i) { if (it.text) { if (firstText_ < 0) firstText_ = i; lastText = i; } });
var VERSES = (window.RQ_VERSES || []).slice(0, 87), ALLV = (window.RQ_VERSES || []).concat(LOVE);
items.forEach(function (it, i) {
if (!it.dir) return;
var kind = (firstText_ < 0 || i < firstText_) ? 'head' : (i > lastText ? 'end' : 'mid');
var key = (it.dir[2] || '').trim(), seed = num * 31 + i * 7 + 3, box;
if (it.dir[1] === '시') {
var kw = key.split(/\s+/), sub = kw[1] || '', pool;
if (kw[0] === '사랑') { pool = POEMS.filter(function (x) { return x.t.indexOf('l') > -1 && (!sub || x.k.indexOf(sub) > -1); }); if (!pool.length) pool = POEMS.filter(function (x) { return x.t.indexOf('l') > -1; }); }
else { pool = POEMS.filter(function (x) { return x.t.indexOf('n') > -1 && (!key || x.k.indexOf(key) > -1); }); if (!pool.length) pool = POEMS.filter(function (x) { return x.t.indexOf('n') > -1; }); }
var po = pick(pool, seed); box = quoteBox(kind, po.fr, po.ko, po.by, true);
} else {
var ref = key.match(/^(.+?)\s*(\d+)\s*[:：장]\s*(\d+)\s*절?$/);
if (ref && bookNo(ref[1])) {
var bn = bookNo(ref[1]), ch = +ref[2], vn = +ref[3];
box = quoteBox(kind, '…', '', BOOKS[bn - 1][0] + ' ' + ch + ':' + vn, false);
var API = 'https://api.getbible.net/v2/';
Promise.all([getJSON(API + 'ls1910/' + bn + '/' + ch + '.json'), getJSON(API + 'korean/' + bn + '/' + ch + '.json')]).then(function (r) {
function v(j) { var a = (j && j.verses) || []; for (var k = 0; k < a.length; k++) if (+a[k].verse === vn) return a[k].text.trim(); return ''; }
box.querySelector('i').textContent = v(r[0]) || '…'; box.querySelector('em').textContent = v(r[1]);
box.querySelector('small').textContent = (r[0].book_name || BOOKS[bn - 1][0]) + ' ' + ch + ':' + vn + (kind === 'end' ? ' · AMEN' : '');
}, function () { box.querySelector('i').textContent = '구절을 불러오지 못했어요'; });
} else if (key.split(/\s+/)[0] === '동성') {
var sr = sameRef(key.split(/\s+/)[1] || '', seed);
box = quoteBox(kind, '…', '', BOOKS[sr[0] - 1][0] + ' ' + sr[1] + ':' + sr[2], false);
(function (bx) { fetchRef(sr[0], sr[1], sr[2], function (v) { bx.querySelector('i').textContent = v[0]; bx.querySelector('em').textContent = v[1]; bx.querySelector('small').textContent = v[2] + (kind === 'end' ? ' · AMEN' : ''); }); })(box);
} else {
var kw2 = key.split(/\s+/), sub2 = kw2[1] || '';
var list = kw2[0] === '사랑' ? (sub2 ? LOVE.filter(function (x) { return x[3].indexOf(sub2) > -1; }) : LOVE) : key && TH[key] ? ALLV.filter(function (x) { return TH[key].test(x[0] + ' ' + x[1]); }) : VERSES;
if (!list.length) list = kw2[0] === '사랑' ? LOVE : (VERSES.length ? VERSES : LOVE);
var vv = pick(list, seed); box = quoteBox(kind, vv[0], vv[1], String(vv[2]).replace(/^—\s*/, ''), false);
}
}
if (kind === 'head') { headSlot.appendChild(box); it.p.parentNode.removeChild(it.p); }
else it.p.parentNode.replaceChild(box, it.p);
});
c.appendChild(el('div', 'bp-ft', '— ' + R.toLowerCase() + ' —'));
c.appendChild(el('div', 'bp-rib'));
}
/* 버전 49: 사진 백업 글의 "구절 …." 줄이 같은 규칙으로 구절을 고를 수 있게 밖으로 꺼내 둬요 */
window.RQ_PICKV = function (type, key, seed, cb) {
key = (key || '').trim();
var VERSES = (window.RQ_VERSES || []).slice(0, 87), ALLV = (window.RQ_VERSES || []).concat(LOVE);
if (type === '시') {
var kw = key.split(/\s+/), sub = kw[1] || '', pool;
if (kw[0] === '사랑') { pool = POEMS.filter(function (x) { return x.t.indexOf('l') > -1 && (!sub || x.k.indexOf(sub) > -1); }); if (!pool.length) pool = POEMS.filter(function (x) { return x.t.indexOf('l') > -1; }); }
else { pool = POEMS.filter(function (x) { return x.t.indexOf('n') > -1 && (!key || x.k.indexOf(key) > -1); }); if (!pool.length) pool = POEMS.filter(function (x) { return x.t.indexOf('n') > -1; }); }
var po = pick(pool, seed);
cb([po.fr.replace(/\//g, ' / '), po.ko.replace(/\//g, ' / '), po.by]); return;
}
var ref = key.match(/^(.+?)\s*(\d+)\s*[:：장]\s*(\d+)\s*절?$/);
if (ref && bookNo(ref[1])) {
var bn = bookNo(ref[1]), ch = +ref[2], vn = +ref[3], API = 'https://api.getbible.net/v2/';
Promise.all([getJSON(API + 'ls1910/' + bn + '/' + ch + '.json'), getJSON(API + 'korean/' + bn + '/' + ch + '.json')]).then(function (r) {
function v(j) { var a = (j && j.verses) || []; for (var k = 0; k < a.length; k++) if (+a[k].verse === vn) return a[k].text.trim(); return ''; }
cb([v(r[0]) || '…', v(r[1]), (r[0].book_name || BOOKS[bn - 1][0]) + ' ' + ch + ':' + vn]);
}, function () { cb(['구절을 불러오지 못했어요', '', BOOKS[bn - 1][0] + ' ' + ch + ':' + vn]); });
return;
}
var kw2 = key.split(/\s+/), sub2 = kw2[1] || '';
if (kw2[0] === '동성') { var sr = sameRef(sub2, seed); fetchRef(sr[0], sr[1], sr[2], cb); return; }
var list = kw2[0] === '사랑' ? (sub2 ? LOVE.filter(function (x) { return x[3].indexOf(sub2) > -1; }) : LOVE) : key && TH[key] ? ALLV.filter(function (x) { return TH[key].test(x[0] + ' ' + x[1]); }) : VERSES;
if (!list.length) list = kw2[0] === '사랑' ? LOVE : (VERSES.length ? VERSES : LOVE);
var vv = pick(list, seed);
cb([vv[0], vv[1], String(vv[2]).replace(/^—\s*/, '')]);
};
window.RQ_LIVRE = run;
})();
(function(){function num(){var n=0;document.querySelectorAll(".rq-fn").forEach(function(s){if(s.closest("[contenteditable=true]"))return;n++;s.textContent="†"+n;});}
document.addEventListener("click",function(e){var s=e.target.closest&&e.target.closest(".rq-fn");var old=document.querySelector(".rq-fnb");if(old&&(!s||old.__s===s)){old.remove();if(s)return;}if(!s||s.closest("[contenteditable=true]"))return;if(old)old.remove();var b=document.createElement("span");b.className="rq-fnb";b.textContent=s.getAttribute("data-fn")||"";b.__s=s;var bk=s.closest("p,li,blockquote,h1,h2,h3,h4")||s;bk.after(b);});
if(document.readyState!=="loading")num();document.addEventListener("DOMContentLoaded",num);setTimeout(num,1500);setTimeout(num,4000);})();
document.addEventListener("click",function(e){var x=e.target.closest&&e.target.closest(".rq-spo");if(x&&!x.closest("[contenteditable=true]"))x.classList.toggle("on");});

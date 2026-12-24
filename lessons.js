// Each example has a button label, English, translation and an observation.
const unit=(title,sub,say,model,pages)=>({title,sub,say,model,pages});
const step=(tab,title,intro,prompt,examples,tip)=>({tab,title,intro,prompt,examples,tip});
const lessons=[
unit("認識不定詞 to V","想要、希望、計畫做什麼？","想想放學後最想做的事，用 I want to … 告訴同學。","I want to play basketball. 我想打籃球。",[
 step("原形動詞","「我想玩」的「玩」，英文怎麼接？","want 是「想要」，play 是「玩」。把兩個動作接起來，在中間放一個 to。這一課把 [to 加原形動詞] 叫做「不定詞」。","換一個人或時間，找出沒變的部分。",[
 ["我想玩","I ~want~ [to play].","我想玩。","V 代表動詞。原形是它最初的樣子，像 play、eat、go。to 和 play 之間要空一格。"],
 ["她想玩","She ~wants~ [to play].","她想玩。","現在說她想玩，want 加 s。to 後面還是 play，不加 s。"],
 ["昨天想玩","I ~wanted~ [to play] yesterday.","我昨天想玩。","過去的時間由 wanted 表示。你只要改前面的動詞，後面的 to play 不用變。"],
 ["想當隊長","I ~want~ [to be] a captain.","我想當隊長。","am、is、are 的原形都是 be。想要「成為」就說 want to be。"]
 ],"看見兩個動詞，先找前面的字。want 喜歡接 to play，enjoy 則要接 playing。不同的字有自己的搭配。"),
 step("常見搭配","同一個動作，換一個心情","想玩、需要玩、決定要玩，意思都不同。先認識前面那個字，再把後面的 to 和動詞一起讀。","點點下面的字，看看它怎麼接。",[
 ["want 想要","I ~want~ [to swim].","我想游泳。","想要一樣東西，可以直接說 I want a ball. 想「做」一件事，才接 to 加動詞。"],
 ["need 需要","We ~need~ [to rest].","我們需要休息。","need 後面說自己需要做什麼，用 need to rest。"],
 ["hope 希望","I ~hope~ [to win].","我希望能贏。","希望的是我，想贏的也是我。說自己的願望可以用 hope to。"],
 ["plan 計畫","We ~plan~ [to camp] here.","我們計畫在這裡露營。","說過去的計畫，plan 變成 planned，後面的 to camp 不變。"],
 ["decide 決定","Carla ~decided~ [to dance].","Carla 決定跳舞。","decided 表示已經做了決定。她後來有沒有跳舞，要看接下來的故事。"],
 ["learn 學會","I’m ~learning~ [to swim].","我正在學游泳。","學會一項技能，常說 learn to swim 或 learn how to swim。"]
 ],"試著把 I want to swim. 的 want 換成 plan，再用中文說說看，意思變成什麼了？"),
 step("邀請和心願","怎麼有禮貌地說「想要」？","would like 和 would love 都可以說「想要」。如果後面是一個動作，就接 to 加原形動詞。","試試看不同的說法。",[
 ["禮貌表達","I ~would like~ [to join] the team.","我想加入這個隊伍。","I would 可以縮成 I’d。I’d like to join. 就是「我想加入」。"],
 ["熱情回應","I ~would love~ [to go]!","我很想去！","比起 would like，would love 的語氣更熱情。love 前面有 would 時說 would love to go。"],
 ["邀請朋友","~Would~ you ~like~ [to come]?","你想來嗎？","問對方時，把 Would 放到句首。可以回答 Yes, I’d love to!"],
 ["wait 等待","We ~waited~ [to get] on the boat.","我們等著上船。","等著做一件事用 wait to 加動詞。等一個人則說 wait for Mia。"],
 ["mean 有意做","I didn’t ~mean~ [to hurt] you.","我不是故意要傷害你的。","mean to 指「打算做、有意做」。mean 加動詞的 ing 形有另一個意思，第六關會比較。"]
 ],"看到 to，先看後面。在 go to school 裡，school 是地方。在 want to go 裡，go 是動詞，to go 才是這裡學的不定詞。")
]),
unit("請別人做一件事","誰來做？怎麼說「不要做」？","請朋友幫你關門，再請他別關門。兩句只差一個字。","I want you to close the door. ／ I want you not to close the door.",[
 step("誰來做","誰想開門？誰去開門？","兩個人都在句子裡時，先說誰「想要」，再把去做動作的那個人放在 [want 和 to 中間]。","換個人來開門。",[
 ["我自己開","I ~want~ [to open] the door.","我想開門。","想開門的是我，開門的也是我。中間不用再放一個人。"],
 ["你來開","I ~want you~ [to open] the door.","我想要你開門。","加上 you，開門的人就變成你了。讀成 I want ／ you ／ to open the door。"],
 ["她來開","I ~want her~ [to open] the door.","我想要她開門。","她當句子開頭的主角用 she。在 want 後面當「被要求的人」用 her，這種形式叫受格。"],
 ["我們來開","Dad ~wants us~ [to open] the door.","爸爸想要我們開門。","爸爸是提出要求的人。被要求的是我們，we 換成 us。"]
 ],"人稱小抄　I 配 me，we 配 us，he 配 him，she 配 her，they 配 them。you 和 it 保持原樣。人名也不用變。"),
 step("請、叫、教","把「請誰」和「做什麼」分開看","先找「誰收到這個請求」，再讀後面的動作。ask 是請，tell 是告訴或吩咐，teach 是教。","點一個動詞，猜猜誰做後面的動作。",[
 ["ask 請","Miss Lin ~asked us~ [to sit down].","林老師請我們坐下。","asked us 是「請我們」。坐下的人是我們，所以用 us。"],
 ["tell 叫","Mom ~told him~ [to wait].","媽媽叫他等一下。","told 是 tell 的過去式。先說 told him，再接 to wait。"],
 ["teach 教","Ricky ~taught me~ [to ride] a bike.","Ricky 教我騎腳踏車。","taught 是 teach 的過去式。被教的是我，所以用 me。"],
 ["need 需要","I ~need you~ [to help] me.","我需要你幫我。","I need to help. 是「我需要去幫忙」。加上 you，幫忙的人就換成你。"],
 ["hope 希望","I ~hope~ [she can come].","我希望她能來。","hope 這裡接完整小句 she can come。也可以加 that，說 I hope that she can come. 想用 her to come，就說 I want her to come."]
 ],"把人名換成代名詞試試看。I asked Ben to wait. 裡的 Ben 可以換成 him。"),
 step("不要做","小心！not 放在哪裡？","如果要別人「不要做」，本課把 not 放在 to 前面，一口氣讀成 [not to 加原形動詞]。","比較三種不同意思，再看一句課文用法。",[
 ["請我跑","Mom ~asked me~ [to run].","媽媽請我跑。","媽媽提出了要求。要求的內容是跑。"],
 ["請我別跑","Mom ~asked me~ [not to run].","媽媽請我不要跑。","直接對我說是 Don’t run! 把媽媽的話轉述給別人時，用 asked me not to run。"],
 ["沒請我跑","Mom ~didn’t ask me~ [to run].","媽媽沒有請我跑。","didn’t ask 表示媽媽沒有提出「要我跑」的要求。她有沒有叫我別跑？這句話沒說。"],
 ["自己不想遇到","I ~hope~ [not to run into] my teacher.","我希望不要偶然遇到老師。","run into 在這裡是「偶然遇到」。自己希望別做某事，也能把 not 放在 to 前面。"]
 ],"別忘了 be。叫我別遲到是 told me not to be late，因為 late 是「遲到的」，需要 be 來接。")
]),
unit("to V 的其他用法","補充說明、表達目的和心情", "拿起書包裡的一樣東西，請同學問你為什麼帶它。試著用 To … 回答。","Why did you bring a pencil? — To draw a map. 為了畫地圖。",[
 step("什麼東西","先說東西，再說它能拿來做什麼","中文說「可以喝的東西」，英文順序剛好倒過來。先放 something（某樣東西），再放 [to drink]（可以喝的）。","小狐狸收拾行李，牠需要什麼？",[
 ["喝的","I need ~something~ [to drink].","我需要一些喝的東西。","to drink 說明要什麼樣的東西，像一個放在後面的形容詞。"],
 ["吃的","Do you have ~anything~ [to eat]?","你有什麼可以吃的嗎？","問句常用 anything。先說 anything，再補上 to eat。"],
 ["要做的","I have a lot of ~things~ [to do].","我有很多事要做。","問自己「什麼事？」to do 補充說明這些是等著要做的事情。"],
 ["沒話說","I have ~nothing~ [to say].","我沒什麼話要說。","nothing 已經有「沒有」的意思，讀成 nothing to say。"]
 ],"拆開比較一下。I want to eat. 是我想吃。I want something to eat. 是我想要一些可以吃的東西。"),
 step("為了什麼","用 to V 回答「為什麼？」","如果後半段說的是「為了什麼目的」，用 [to 加原形動詞]。也可以寫成 in order to，意思是「為了」。","把同一個目的移到前面，或改成問答。",[
 ["目的放後面","I got up early [to see the sunrise].","我早起是為了看日出。","我做了什麼？早起。為了什麼？看日出。sunrise 就是日出。"],
 ["目的放前面","[To see the sunrise], I got up early.","為了看日出，我很早就起床。","把整段目的搬到前面，To 要大寫，目的說完加逗號。"],
 ["長一點的說法","I got up early [in order to see the sunrise].","我為了看日出而早起。","in order to 後面一樣接原形 see。"],
 ["用 Why 問","~Why~ did you get up early? — [To see the sunrise].","你為什麼早起？為了看日出。","Why 可以問原因或目的。對方知道你在說早起，所以只答目的就可以。"],
 ["用 What 問","~What~ did you get up early ~for~? — [To see the sunrise].","你早起是為了什麼？為了看日出。","問目的也能用 What ... for? 記得句尾有 for。用 Why 問就不用再加 for。"]
 ],"試著在 to 前面放「為了」。如果「我早起，為了看日出」很合理，就找到了目的。"),
 step("什麼心情","為什麼開心？為什麼難過？","有些形容詞在說心情，像 happy、glad、sad、sorry。後面的 to V 能說明 [產生這個心情的原因]。","比較同一段 to see you，意思有什麼不同？",[
 ["來見你","I ~came~ [to see you].","我來是為了見你。","前面是動作 came，「見你」是來的目的。"],
 ["開心見你","I’m ~happy~ [to see you].","見到你，我很開心。","前面是心情 happy。因為見到你，所以我很高興。這裡不用翻成「為了」。"],
 ["很高興幫忙","I’m ~glad~ [to help].","我很樂意幫忙。","glad 在這裡表示很高興、很樂意。"],
 ["聽到壞消息","I’m ~sorry~ [to hear that].","聽到那件事，我很遺憾。","sorry 也能用來表達關心。朋友遇到不開心的事時，可以用這句話回應。"]
 ],"分辨的小問題是「打算達成什麼？」還是「什麼事讓我有這個感覺？」"),
 step("省掉重複","句尾只有一個 to，也可以嗎？","前面說過的動作，大家都知道時，有時可以省下來。這些句子留下 [to]，讓聽的人知道你指的是前面那件事。課本稱它為「代不定詞」。","點「省掉重複」比較長短兩句。",[
 ["完整回答","Do you want to join us? — I’d love [to join you]!","你想加入我們嗎？我很想加入你們！","後面又說了一次「加入」這件事。看看能不能說短一點。"],
 ["省掉重複","Do you want to join us? — I’d love [to]!","你想加入我們嗎？我很樂意！","聽的人已經知道你很樂意加入。拿掉 join you，留下 to 就可以。"],
 ["換成否定","Ben wants to dance, but I don’t want [to].","Ben 想跳舞，但我不想。","把 dance 放回最後面，就是 I don’t want to dance. 這裡保留 to。"],
 ["聽別人的話","I cleaned up because Dad ~told me~ [to].","我收拾好了，因為爸爸叫我收拾。","爸爸說的內容是 clean up。前面說過了，結尾就說 told me to。"]
 ],"想確認自己懂了嗎？把省掉的動作放回去，再從頭讀一次。")
]),
unit("認識動名詞 V-ing","把一個動作當成一件事","想想你在家喜歡做什麼。把動作改成 ing 形，接在 I enjoy 後面。","I enjoy drawing animals. 我喜歡畫動物。",[
 step("一件事","游泳很好玩。什麼很好玩？","答案是「游泳這件事」。把 swim 變成 [swimming]，就能像一個名字，把整件事放在句首當主詞。這就是動名詞。","點選例句，看看每個 swimming 在做什麼。",[
 ["當主詞","[Swimming] is fun.","游泳很好玩。","這整句在談「游泳」，swimming 是主詞。指一件事，後面用 is。"],
 ["當受詞","I ~enjoy~ [swimming].","我喜歡游泳。","我喜歡什麼？游泳這件事。swimming 放在 enjoy 後面當受詞，也就是喜歡的對象。"],
 ["正在游泳","I [am swimming] now.","我現在正在游泳。","am swimming 表示動作正在發生，這裡是現在進行式。雖然也有 ing，這裡的 swimming 叫現在分詞。"],
 ["整串當主詞","[Reading comic books] is fun.","看漫畫很有趣。","雖然 books 有很多本，「看漫畫」整段還是同一件事，所以用 is。"]
 ],"看到 ing 先別急著翻成「正在」。問問看，句子是在說「一件事」，還是在說某人「正在做」？"),
 step("常見搭配","喜歡、做完、繼續、練習","接在 enjoy、finish、keep、practice 後面的動作，用 [V-ing]。就算前面的動詞換了時間或人物，後面的搭配也不變。","選一個動詞，再讀完整的一句。",[
 ["enjoy 喜歡","I ~enjoy~ [reading] comics.","我喜歡看漫畫。","enjoy 和 like 都能表示喜歡。enjoy 後面接動作時，用 reading。"],
 ["finish 完成","Carla ~finished~ [reading] a book.","Carla 讀完了一本書。","昨天讀完就用 finished。後面說完成了哪件事，還是用 reading。"],
 ["keep 一直","Ricky ~kept~ [asking] questions.","Ricky 一直問問題。","kept 是 keep 的過去式。問了一題又一題，用 kept asking。"],
 ["practice 練習","Did you ~practice~ [dancing] last night?","你昨晚有練習跳舞嗎？","Did 後面的 practice 用原形，practice 後面的 dance 改成 dancing。"]
 ],"試著比較「想做」和「做完」。I want to read a book. 我想讀一本書。I finished reading a book. 我讀完了一本書。"),
 step("一整組記","看到 busy，後面接什麼？","有些線索是一整組字。先把 [be busy] 認成「忙著」，再接一個 ing 動作。be 要依照人和時間換成 am、is、are、was 或 were。","每個片語都可以點開看例句。",[
 ["be busy 忙著","Carla ~was busy~ [looking after] the baby.","Carla 當時忙著照顧寶寶。","look after 是「照顧」。只把 look 變成 looking，after 留在原位。"],
 ["give up 放棄","Don’t ~give up~ [trying].","別放棄嘗試。","give up 是一整組，說明放棄做什麼時用 V-ing。"],
 ["go on 繼續","She ~went on~ [reading] the story.","她繼續讀那個故事。","繼續做同一件事用 go on doing。說接著做另一件事，也可能看到 go on to do。"],
 ["have fun 玩得開心","We ~had fun~ [flying] kites.","我們放風箏放得很開心。","had 是 have 的過去式。做什麼玩得開心？接 flying kites。"],
 ["have trouble 有困難","I ~have trouble~ [finding] my keys.","我找鑰匙找得很辛苦。","有困難的是找鑰匙這件事。trouble 後面可以直接接 finding。"],
 ["take turns 輪流","We ~take turns~ [feeding] the cat.","我們輪流餵貓。","一人一次，叫做 take turns。這課先練 take turns doing。有時也會看到 take turns to do。"]
 ],"英文有不同的說法。「照顧」也可以說 take care of，所以 busy looking after the baby 也能說 busy taking care of the baby。"),
 step("拼字","加 ing 時，字尾要不要變？","先看動詞最後幾個字母。大部分直接加 ing，有些要先拿掉 e，有些要把最後一個字母多寫一次。","點動詞看它變身。",[
 ["play","play　[playing]","玩","直接加 ing。字尾的 y 留著，fly 也一樣，變成 flying。"],
 ["dance","dance　[dancing]","跳舞","去掉字尾不發音的 e，再加 ing。make 變 making，write 變 writing。"],
 ["see","see　[seeing]","看見","結尾是 ee，兩個 e 都要留著，直接加 ing。"],
 ["swim","swim　[swimming]","游泳","像 swim、run、sit 這些單音節字，結尾是短母音加一個子音字母，把最後一個字母多寫一次。run 變 running，sit 變 sitting。"],
 ["lie","lie　[lying]","躺下","結尾是 ie 時，把 ie 換成 y 再加 ing。tie 也會變成 tying。"]
 ],"別只看最後一個字母。read 裡的 ea 是長音，直接寫 reading。字尾 w、x、y 也不重複，像 snowing、fixing、playing。")
]),
unit("介系詞和 mind","誰來開窗？一個字就能改變意思","和同桌練習換座位。先問「你介意坐這裡嗎？」再問「你介意我坐這裡嗎？」","Do you mind sitting here? ／ Do you mind my sitting here?",[
 step("介系詞","先找到 at、for、about 這些小字","介系詞像一座小橋，能接到人、東西或一件事。先看 good at math（數學很棒）。如果後面換成動作，就把它變成 [V-ing]。","換一座小橋，讀一個生活例句。",[
 ["at","She is ~good at~ [drawing].","她很會畫畫。","good at 後面可以放 math，也能放 drawing。動作 draw 要變成 drawing。"],
 ["for","Thank you ~for~ [helping] me.","謝謝你幫我。","謝謝你做了哪件事？用 for 接 helping me。"],
 ["about","We’re talking ~about~ [making] pizza.","我們正在討論做披薩的事。","are talking 是正在討論。about 後面的 making pizza 才是討論的那件事。"],
 ["of","Don’t be ~afraid of~ [making] mistakes.","別害怕犯錯。","afraid of 是「害怕」。make mistakes 是「犯錯」。放在 of 後面，make 變 making。"],
 ["in","I’m ~interested in~ [cooking].","我對烹飪有興趣。","interested in 後面可以放 music，也能放 cooking。"],
 ["on","Please ~focus on~ [reading].","請專心閱讀。","focus on 是「專心在……上」。on 後面接 reading。"],
 ["like 像","It’s ~like~ [flying].","感覺就像在飛。","這裡的 like 是「像」，當介系詞。I like flying. 裡的 like 則是動詞「喜歡」。"]
 ],"補充一個特別的 to。look forward to 是「期待」，這個 to 是介系詞，所以說 I look forward to seeing you. 我很期待見到你。"),
 step("誰做動作","你介意開窗嗎？還是介意我開窗？","mind 是「介意」。用 Would you mind 加 [V-ing]，可以禮貌地請對方幫忙。加上 my，就變成問對方介不介意「我做這件事」。","點「你開」和「我開」，看誰要走到窗邊。",[
 ["你開","Would you ~mind~ [opening] the window?","你介意開一下窗戶嗎？","opening 前面沒有其他人。這裡是請對方去開窗。"],
 ["我開","Would you ~mind~ [my opening] the window?","你介意我開窗嗎？","my 是「我的」，也叫所有格。my opening the window 把「我開窗」當成一件事。"],
 ["口語說法","Would you ~mind~ [me opening] the window?","你介意我開窗嗎？","口語裡也常聽到 me opening。和 my opening 一樣，想去開窗的是我。做本課書面練習時，可以先練 my。"],
 ["另一個人","We enjoyed [her singing].","我們很喜歡她的演唱。","her singing 是她唱歌這件事。my、your、his、her、our、their 也能放在動名詞前面，指出誰做。"]
 ],"Do you mind …? 也能問「你介意嗎？」Would you mind …? 語氣更委婉一些。"),
 step("怎麼回答","如果不介意，怎麼回答？","朋友問 Would you mind my opening the window? 他想開窗。想想看，他問的是你 [介不介意]，所以先別急著說 Yes。","選一種心情，學一句回答。",[
 ["我不介意","[No, not at all.] Go ahead.","不，一點也不介意。請開吧。","No 是回答「不介意」。加上 Go ahead.（請吧）就更清楚了。"],
 ["我會冷","[I’m sorry], but I’m cold. Can we keep it closed?","不好意思，我會冷。可以讓窗戶關著嗎？","如果不希望對方開窗，可以客氣地說出理由，再提出自己的希望。"],
 ["願意幫忙","Would you mind helping me? — [Of course not.]","你介意幫我嗎？當然不介意。","對方想請你幫忙。Of course not. 表示你不介意，可以再說 I can help!"]
 ],"兩種有禮貌的問題，接法不同。Would you like to play? 問你想不想玩。Would you mind waiting? 問你介不介意等一下。")
]),
unit("to V 還是 V-ing？","兩種都行嗎？解開 try 的祕密","窗戶卡住了，請朋友用力打開。房裡很熱，建議朋友開窗試試。兩次的 try 怎麼接？","Try to open the window. ／ Try opening the window.",[
 step("兩種都行","喜歡唱歌，可以有兩種說法","說日常喜好時，like、love、hate 後面常能接 to V 或 V-ing。說「開始」的 start 和 begin 也常有兩種接法。","找出每一組裡，換了形式的動作。",[
 ["like 喜歡","I like [singing]. ／ I like [to sing].","我喜歡唱歌。","like singing 常強調享受唱歌。like to sing 也能說自己的偏好或習慣。這裡兩句意思很接近。"],
 ["love 喜愛","I love [dancing]. ／ I love [to dance].","我愛跳舞。","談喜好時兩種都可以。前面加 would 變成「很想」時，用 I’d love to dance."],
 ["hate 討厭","I hate [waiting]. ／ I hate [to wait].","我討厭等待。","這裡都表示不喜歡等。hate to 也常用來說不太願意去做的事。"],
 ["start 開始","It started [raining]. ／ It started [to rain].","開始下雨了。","說開始下雨，兩種接法都可以。started 已經說明是過去。"],
 ["begin 開始","We began [walking]. ／ We began [to walk].","我們開始走路。","began 是 begin 的過去式。說開始走路，這兩種都很自然。"]
 ],"中文都能翻成「喜歡」，接法卻有差別。like 可以兩種都接，enjoy 接動作時用 V-ing。"),
 step("try 的差別","同一扇窗，兩種不同的難題","[try to V] 強調努力做一件有難度的事。[try V-ing] 則是試一個方法，看看能不能解決另一個問題。","先想想真正的難題，再選情境。",[
 ["窗戶卡住了","I ~tried~ [to open] the window, but it was stuck.","我努力想把窗戶打開，可是它卡住了。","難的是把窗戶打開，所以用 tried to open。光看 tried to 只知道有努力，結果要看後文。"],
 ["房間太熱了","It’s hot. ~Try~ [opening] the window.","好熱。開窗試試看。","要解決的是太熱。開窗只是其中一個方法，想看看有沒有效。"],
 ["努力睡著","I ~tried~ [to sleep], but it was noisy.","我努力想睡著，可是周圍很吵。","想達成的是睡著。很難做到，所以說 tried to sleep。"],
 ["試個方法","I couldn’t sleep, so I ~tried~ [reading] a book.","我睡不著，所以試著看書。","看書不是最後的目標。這是我為了入睡而試的一個方法。"]
 ],"還有一組會換意思。I didn’t mean to shout. 我不是故意要大叫。Camping means sleeping outside. 露營意味著要睡在外面。"),
 step("改寫和合併","把句子拆開，再組回來","先找哪個字要表示時間，再看它後面的動作怎麼接。合併兩句時，找出 it 或 that 指的是哪件事。","選一種改寫方法，注意前後動詞怎麼變。",[
 ["加 finish","I drew a cat. ／ I ~finished~ [drawing] a cat.","我畫了一隻貓。／ 我畫完了一隻貓。","drew 表示過去。加了 finish 以後，由 finished 表示過去，draw 就照搭配變成 drawing。"],
 ["加 plan","I drew a cat. ／ I ~planned~ [to draw] a cat.","我畫了一隻貓。／ 我計畫畫一隻貓。","把時間交給 planned，再接 to draw。計畫畫一隻貓，不一定已經畫了。"],
 ["換主詞形式","[Reading] is fun. ／ [To read] is fun.","閱讀很有趣。","兩種都可以當主詞。一般聊天時 Reading is fun. 更常見，也可以說 It’s fun to read."],
 ["合併 it","I draw cats. I enjoy it. ／ I ~enjoy~ [drawing cats].","我畫貓。我喜歡這件事。／ 我喜歡畫貓。","it 指畫貓這件事。把 draw cats 變成 drawing cats，放進 it 的位置。"],
 ["合併兩個人","Mia sings. I want her to do that. ／ I ~want Mia~ [to sing].","Mia 唱歌。我想要她這麼做。／ 我想要 Mia 唱歌。","想要的是我，唱歌的是 Mia。用 Mia 取代 her，再用 sing 取代 do that。"]
 ],"解題順序很簡單。先找空格前的字，再問「誰做？」。遇到 try，最後再想「要努力做到，還是試一個方法？」。")
])
];

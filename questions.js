// Family Feud Questions and Answers
const questions = [
    {
        question: "Jakie formy wypoczynku były najpopularniejsze dla dzieci i młodzieży w PRL?",
        answers: [
            { text: "Kolonie letnie", points: 45 },
            { text: "Obozy harcerskie (pod namiotami)", points: 32 },
            { text: "Zimowiska", points: 28 },
            { text: "Półkolonie (w mieście)", points: 18 },
            { text: "Biwaki szkolne", points: 15 },
           
        ]
    },
    {
        question: "Kto organizował wyjazdy wakacyjne dla Polaków w tamtych latach?",
        answers: [
            { text: "Fundusz Wczasów Pracowniczych (FWP)", points: 38 },
            { text: "Zakład pracy (wczasy zakładowe)", points: 35 },
            { text: "Związki zawodowe", points: 22 },
            { text: "Związek Harcerstwa Polskiego (ZHP)", points: 18 },
            { text: "Spółdzielnia Gromada", points: 15 },
            { text: "Biura podróży", points: 12 },
           
        ]
    },
    {
        question: "Gdzie nocowali turyści w latach 80 gdy brakowało pieniędzy lub miejsc w hotelach?",
        answers: [
            { text: "U rodziny albo krewnych", points: 42 },
            { text: "pod namiotami", points: 38 },
            { text: "na kwaterze prywatnej", points: 35 },
            { text: "w domku letniskowym", points: 28 },
            { text: "w stodole albo u gospodarza na sianie", points: 25 },
        ]
    },
    {
        question: "Jakie nietypowe rodzaje wczasów pojawiły się w ofercie w latach 80? ",
        answers: [
            { text: "wczasy odchudzające", points: 40 },
            { text: "wczasy językowe", points: 35 },
            { text: "wczasy tzw. w siodle", points: 32 },
            { text: "wczasy dla seniorów", points: 28 },
            { text: "wczasy dla matek z dziecmi", points: 25 },
            { text: "wczasy samochodowe dla posiadaczy aut", points: 20 },
        ]
    },
    {
        question: "Co się kojarzy z wczasami pod gruszą?",
        answers: [
            { text: "Wieś", points: 38 },
            { text: "cisza i spokój ", points: 35 },
            { text: "świeże powietrze", points: 32 },
            { text: "Spółdzielnia Gromada", points: 28 },
            { text: "Tanie jedzenie, swojskie wyroby", points: 25 },
            { text: "pomoc przy żniwach", points: 22 },
        ]
    },
    {
        question: "Dlaczego w latach 80 spadła liczba osób wyjeżdżających na wczasy zorganizowane?",
        answers: [
            { text: "kryzys gospodarczy", points: 42 },
            { text: "zły stan ośrodków wczasowych", points: 38 },
            { text: "Rosnące ceny", points: 35 },
            { text: "brak miejsc", points: 28 },
            { text: "Słabe jedzenie", points: 25 },

        ]
    },
    {
        question: "Co zabierał ze soba turysta jadący na camping Maluchem",
        answers: [
            { text: "namiot", points: 40 },
            { text: "Butle gazową", points: 38 },
            { text: "konserwy, słoiki z jedzeniem", points: 35 },
            { text: "śpiwory, koce", points: 32 },
            { text: "składane krzesełka i stolik", points: 28 },

        ]
    },
    {
        question: "Gdzie najczęściej znajdowały sie ośrodki wczasowe FWP",
        answers: [
            { text: "W górach", points: 45 },
            { text: "Nad morzem", points: 38 },
            { text: "Na Mazurach", points: 35 },
            { text: "W uzdrowiskach", points: 32 },
            { text: "W lasach", points: 28 },

        ]
    },
    {
        question: "Po co ludzie jeździli do sanatorium lub uzdrowiska",
        answers: [
            { text: "Polepszyć swoje zdrowie", points: 42 },
            { text: "Odpocząć", points: 38 },
            { text: "Na zabiegi", points: 35 },
            { text: "Potańczyć", points: 32 },
            { text: "Zapobiegać chorobom zawodowym", points: 28 },

        ]
    },
    {
        question: "Jakie budynki pełniły funkcję bazy noclegowej na koloniach lub wczasach?",
        answers: [
            { text: "szkoły", points: 40 },
            { text: "domki kempingowe", points: 38 },
            { text: "domki wczasowe", points: 35 },
            { text: "namioty", points: 32 },
            { text: "Pałace, dworki", points: 28 },

        ]
    },
    {
        question: "Co robiła młodzież na obozach wędrownych?",
        answers: [
            { text: "Chodziła po górach", points: 42 },
            { text: "Spała w schroniskach", points: 38 },
            { text: "zwiedzała kraj", points: 35 },
            { text: "pływała kajakami", points: 32 },
            { text: "Śpiewała przy ognisku", points: 28 },

        ]
    },
    {
        question: "Jaka grupa społeczna miała swoje własne, branżowe domy wczasowe i sanatoria?",
        answers: [
            { text: "Górnicy", points: 45 },
            { text: "Hutnicy", points: 38 },
            { text: "Kolejarze", points: 35 },
            { text: "Nauczyciele ZNP", points: 32 },
            { text: "Wojskowi", points: 28 },

        ]
    },
    {
        question: "Jak spędzano czas na wczasach gdy nie było pogody",
        answers: [
            { text: "grając w karty, gry planszowe", points: 42 },
            { text: "w świetlicy oglądając filmy albo czytając", points: 38 },
            { text: "na potańcówkach", points: 35 },
            { text: "w kawiarniach", points: 32 },
            { text: "siedząc w domu, namiocie", points: 28 },

        ]
    },
    {
        question: "Name a type of pet",
        answers: [
            { text: "Dog", points: 45 },
            { text: "Cat", points: 42 },
            { text: "Fish", points: 35 },
            { text: "Bird", points: 32 },
            { text: "Hamster", points: 28 },
            { text: "Rabbit", points: 25 },
            { text: "Turtle", points: 22 },
            { text: "Guinea Pig", points: 18 }
        ]
    },
    {
        question: "Name something you might see at a wedding",
        answers: [
            { text: "Bride", points: 42 },
            { text: "Groom", points: 38 },
            { text: "Wedding Cake", points: 35 },
            { text: "Flowers", points: 32 },
            { text: "Rings", points: 28 },
            { text: "Photographer", points: 25 },
            { text: "Music", points: 22 },
            { text: "Dancing", points: 18 }
        ]
    }
];

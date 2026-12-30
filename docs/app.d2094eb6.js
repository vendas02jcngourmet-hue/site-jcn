(function(){
'use strict';
/* Catálogo JCN 2026: textos e fichas (sem preços) */
const CAT26_TEXTOS = ["A banqueta alta é a escolha ideal para quem busca praticidade, conforto e um visual moderno para diversos ambientes. Perfeita para cozinhas, áreas gourmet, bares, bancadas e espaços comerciais. Com design funcional e estrutura resistente, oferece estabilidade e conforto no uso diário. Suas dimensões proporcionam uma altura ideal para bancadas altas.","A chapeira JCN Gourmet é um equipamento utilizado em bares, lanchonetes e demais localidades para produzir lanches e porções quentes a gás. Estrutura em aço inoxidável escovado, que facilita a limpeza, e chapa inteiriça de aço carbono SAE 1020: o calor é retido por mais tempo, alcançando a temperatura necessária para o bom selamento da carne.","A sanduicheira JCN Gourmet é um equipamento para produzir sanduíches quentes a gás. Prensa em aço carbono, que proporciona maior temperatura e maior qualidade no alimento; o corpo externo é confeccionado em aço inox, sinônimo de qualidade e durabilidade.","Banqueta baixa de design moderno, ideal para pé de balcão. Compacta na medida certa, une conforto, praticidade e um visual contemporâneo que combina com qualquer área gourmet. Assento em napa.","Engenho para cana, usado para extrair caldo de cana e destinado ao uso doméstico. Moendas (rolos) em alumínio, engrenagens em ferro fundido e laterais em chapa de aço.","Fogão industrial camping de mesa a gás, com queimador de alta pressão. Ideal para caminhoneiros que precisam de praticidade na estrada ou para quem ama acampar e cozinhar ao ar livre com eficiência. Produto robusto, econômico e fácil de instalar.","Ideal para estabelecimentos que buscam eficiência e praticidade, o tacho fritador a gás em inox de 6 litros é perfeito para frituras rápidas e uniformes. Fabricado em aço inoxidável, oferece alta durabilidade, fácil limpeza e excelente resistência à corrosão. Compacto e funcional, conta com queimador de alta performance que mantém a temperatura estável, garantindo alimentos crocantes e bem preparados.","Ideal para fogões de alta pressão. Produto resistente, com tubo interno em PVC flexível e registro de fechamento de gás, garantindo segurança e praticidade no uso.","Ideal para uma culinária mais rústica, o disco de arado em aço carbono proporciona preparo uniforme, sabor caseiro e alta resistência. Perfeito para carnes, legumes e receitas feitas no fogo.","Linha de fogão industrial Perfil 5, desenvolvida para pequenos estabelecimentos ou residências, produzida em aço carbono, com grelhas 30×30 em aço carbono e pintura eletrostática. A linha vai de 1 a 8 bocas, em baixa e alta pressão. Fornos em aço carbono com pintura eletrostática.","Linha de fogão industrial Perfil 5, desenvolvida para pequenos estabelecimentos ou residências, produzida em aço carbono, com grelhas 30×30 em ferro fundido de 6 dedos e pintura eletrostática. A linha vai de 1 a 8 bocas, em baixa e alta pressão. Fornos em aço carbono com pintura eletrostática.","Linha de fogão industrial Perfil 7, desenvolvida para grandes estabelecimentos, produzida em aço carbono, com grelhas 30×30 em ferro fundido de 6 dedos e pintura eletrostática. A linha vai de 1 a 8 bocas, em baixa e alta pressão. Fornos em aço carbono com pintura eletrostática.","O cabideiro em aço carbono combina resistência e praticidade no dia a dia, sendo ideal para pendurar roupas, bolsas e acessórios. Seu design se adapta a diferentes estilos de decoração, em halls, quartos ou escritórios.","Os cortadores de legumes JCN Gourmet facilitam na hora de fazer aquelas batatas palito crocantes e saborosas. Ideais para cortar legumes e frutas em palitos e cubos, para uso doméstico, comercial e industrial. É lavável, desmontável e possui base antiderrapante.","Os fogões de alta pressão têm como aplicação a retomada rápida para alimentos que precisam manter um nível de temperatura. Disponíveis nos modelos 20×20 e 30×30, com seis dedos de apoio, chapas de aço carbono e pintura eletrostática. Bandejas coletoras de chapa de aço galvanizado, design moderno, facilidade de montagem e alta durabilidade. Os modelos 20×20 não acompanham bandejas coletoras.","Prática, segura e higiênica: a escolha certa para a sua panificadora. A mesa de panificação em aço inox não contamina os alimentos, não retém odores e é fácil de limpar. Ideal para quem busca qualidade e confiança no preparo diário.","Versátil, potente e durável. O maçarico lança-chamas sapecador é ideal para sapecar carnes, aquecer ferragens, aplicar manta líquida e muito mais. É a ferramenta certa para cozinha, agro e construção."];
const PRECO_COLORS = {};
const CAT26 = [["ff006","industriais","Fogão Perfil 5, 2 bocas, queimadores simples, de mesa","FF006","Aço carbono","#2B2B2B",10,[["Linha","Perfil 5"],["Bocas","2"],["Versão","De mesa"],["Queimadores","Simples"],["Pressão","Baixa"],["Grelha","Ferro fundido 30×30"]],"",0,"g-ff006","ferro","Perfil 5, queimadores simples"],["ff008","industriais","Fogão Perfil 5, 2 bocas, queimadores simples","FF008","Aço carbono","#2B2B2B",10,[["Linha","Perfil 5"],["Bocas","2"],["Queimadores","Simples"],["Pressão","Baixa"],["Grelha","Ferro fundido 30×30"]],"ff009",0,"g-ff008","ferro","Perfil 5, queimadores simples","p5p"],["ff029","industriais","Fogão Perfil 5, 3 bocas, queimadores simples","FF029","Aço carbono","#2B2B2B",10,[["Linha","Perfil 5"],["Bocas","3"],["Queimadores","Simples"],["Pressão","Baixa"],["Grelha","Ferro fundido 30×30"]],"ff101",0,"g-ff029","ferro","Perfil 5, queimadores simples","p5p"],["ff010","industriais","Fogão Perfil 5, 4 bocas, queimadores simples","FF010","Aço carbono","#2B2B2B",10,[["Linha","Perfil 5"],["Bocas","4"],["Queimadores","Simples"],["Pressão","Baixa"],["Grelha","Ferro fundido 30×30"]],"ff011",0,"g-ff010","ferro","Perfil 5, queimadores simples","p5g"],["ff020","industriais","Fogão Perfil 5, 6 bocas, queimadores simples","FF020","Aço carbono","#2B2B2B",10,[["Linha","Perfil 5"],["Bocas","6"],["Queimadores","Simples"],["Pressão","Baixa"],["Grelha","Ferro fundido 30×30"]],"ff019",0,"g-ff020","ferro","Perfil 5, queimadores simples","p5g"],["ff983","industriais","Fogão Perfil 5, 1 boca, queimador simples","FF983","Aço carbono","#2B2B2B",9,[["Linha","Perfil 5"],["Bocas","1"],["Queimadores","Simples"],["Pressão","Baixa"],["Grelha","Aço carbono 30×30"]],"",0,"","aco","Perfil 5, queimadores simples"],["ff982","industriais","Fogão Perfil 5, 2 bocas, queimadores simples, de mesa","FF982","Aço carbono","#2B2B2B",9,[["Linha","Perfil 5"],["Bocas","2"],["Versão","De mesa"],["Queimadores","Simples"],["Pressão","Baixa"],["Grelha","Aço carbono 30×30"]],"",0,"g-ff006","aco","Perfil 5, queimadores simples"],["ff981","industriais","Fogão Perfil 5, 2 bocas, queimadores simples","FF981","Aço carbono","#2B2B2B",9,[["Linha","Perfil 5"],["Bocas","2"],["Queimadores","Simples"],["Pressão","Baixa"],["Grelha","Aço carbono 30×30"]],"ff009",0,"g-ff008","aco","Perfil 5, queimadores simples","p5p"],["ff980","industriais","Fogão Perfil 5, 3 bocas, queimadores simples","FF980","Aço carbono","#2B2B2B",9,[["Linha","Perfil 5"],["Bocas","3"],["Queimadores","Simples"],["Pressão","Baixa"],["Grelha","Aço carbono 30×30"]],"ff101",0,"g-ff029","aco","Perfil 5, queimadores simples","p5p"],["ff979","industriais","Fogão Perfil 5, 4 bocas, queimadores simples","FF979","Aço carbono","#2B2B2B",9,[["Linha","Perfil 5"],["Bocas","4"],["Queimadores","Simples"],["Pressão","Baixa"],["Grelha","Aço carbono 30×30"]],"ff011",0,"g-ff010","aco","Perfil 5, queimadores simples","p5g"],["ff978","industriais","Fogão Perfil 5, 6 bocas, queimadores simples","FF978","Aço carbono","#2B2B2B",9,[["Linha","Perfil 5"],["Bocas","6"],["Queimadores","Simples"],["Pressão","Baixa"],["Grelha","Aço carbono 30×30"]],"ff019",0,"g-ff020","aco","Perfil 5, queimadores simples","p5g"],["ff143","industriais","Fogão Perfil 5, 1 boca, queimador duplo, de mesa","FF143","Aço carbono","#2B2B2B",10,[["Linha","Perfil 5"],["Versão","De mesa"],["Queimadores","1 duplo"],["Pressão","Baixa"],["L × A × P","39 × 150 × 465 mm"],["Corpo","Aço carbono"],["Grelha","Ferro fundido 30×30"],["Pintura","Eletrostática"],["Peso","3,5 kg"]],"ff143",0,"g-ff143","ferro","Perfil 5, queimadores duplos"],["ff141","industriais","Fogão Perfil 5, 1 boca, queimador duplo","FF141","Aço carbono","#2B2B2B",10,[["Linha","Perfil 5"],["Bocas","1"],["Queimadores","Duplos"],["Pressão","Baixa"],["Grelha","Ferro fundido 30×30"]],"",0,"g-ff141","ferro","Perfil 5, queimadores duplos"],["ff154","industriais","Fogão Perfil 5, 2 bocas, queimadores duplos, de mesa","FF154","Aço carbono","#2B2B2B",10,[["Linha","Perfil 5"],["Bocas","2"],["Versão","De mesa"],["Queimadores","Duplos"],["Pressão","Baixa"],["Grelha","Ferro fundido 30×30"]],"",0,"g-ff154","ferro","Perfil 5, queimadores duplos"],["ff130","industriais","Fogão Perfil 5, 2 bocas, queimadores duplos","FF130","Aço carbono","#2B2B2B",10,[["Linha","Perfil 5"],["Bocas","2"],["Queimadores","Duplos"],["Pressão","Baixa"],["Grelha","Ferro fundido 30×30"]],"ff009",0,"g-ff130","ferro","Perfil 5, queimadores duplos","p5p"],["ff198","industriais","Fogão Perfil 5, 3 bocas, queimadores duplos","FF198","Aço carbono","#2B2B2B",10,[["Linha","Perfil 5"],["Bocas","3"],["Queimadores","Duplos"],["Pressão","Baixa"],["Grelha","Ferro fundido 30×30"]],"ff101",0,"g-ff198","ferro","Perfil 5, queimadores duplos","p5p"],["ff199","industriais","Fogão Perfil 5, 4 bocas, queimadores duplos","FF199","Aço carbono","#2B2B2B",10,[["Linha","Perfil 5"],["Bocas","4"],["Queimadores","Duplos"],["Pressão","Baixa"],["Grelha","Ferro fundido 30×30"]],"ff011",0,"g-ff199","ferro","Perfil 5, queimadores duplos","p5g"],["ff200","industriais","Fogão Perfil 5, 6 bocas, queimadores duplos","FF200","Aço carbono","#2B2B2B",10,[["Linha","Perfil 5"],["Bocas","6"],["Queimadores","Duplos"],["Pressão","Baixa"],["Grelha","Ferro fundido 30×30"]],"ff019",0,"g-ff200","ferro","Perfil 5, queimadores duplos","p5g"],["ff971","industriais","Fogão Perfil 5, 1 boca, queimador duplo, de mesa","FF971","Aço carbono","#2B2B2B",9,[["Linha","Perfil 5"],["Bocas","1"],["Versão","De mesa"],["Queimadores","Duplos"],["Pressão","Baixa"],["Grelha","Aço carbono 30×30"]],"ff143",0,"g-ff143","aco","Perfil 5, queimadores duplos"],["ff970","industriais","Fogão Perfil 5, 1 boca, queimador duplo","FF970","Aço carbono","#2B2B2B",9,[["Linha","Perfil 5"],["Bocas","1"],["Queimadores","Duplos"],["Pressão","Baixa"],["Grelha","Aço carbono 30×30"]],"",0,"g-ff141","aco","Perfil 5, queimadores duplos"],["ff969","industriais","Fogão Perfil 5, 2 bocas, queimadores duplos, de mesa","FF969","Aço carbono","#2B2B2B",9,[["Linha","Perfil 5"],["Bocas","2"],["Versão","De mesa"],["Queimadores","Duplos"],["Pressão","Baixa"],["Grelha","Aço carbono 30×30"]],"",0,"g-ff154","aco","Perfil 5, queimadores duplos"],["ff968","industriais","Fogão Perfil 5, 2 bocas, queimadores duplos","FF968","Aço carbono","#2B2B2B",9,[["Linha","Perfil 5"],["Bocas","2"],["Queimadores","Duplos"],["Pressão","Baixa"],["Grelha","Aço carbono 30×30"]],"ff009",0,"g-ff130","aco","Perfil 5, queimadores duplos","p5p"],["ff967","industriais","Fogão Perfil 5, 3 bocas, queimadores duplos","FF967","Aço carbono","#2B2B2B",9,[["Linha","Perfil 5"],["Bocas","3"],["Queimadores","Duplos"],["Pressão","Baixa"],["Grelha","Aço carbono 30×30"]],"ff101",0,"g-ff198","aco","Perfil 5, queimadores duplos","p5p"],["ff966","industriais","Fogão Perfil 5, 4 bocas, queimadores duplos","FF966","Aço carbono","#2B2B2B",9,[["Linha","Perfil 5"],["Bocas","4"],["Queimadores","Duplos"],["Pressão","Baixa"],["Grelha","Aço carbono 30×30"]],"ff011",0,"g-ff199","aco","Perfil 5, queimadores duplos","p5g"],["ff965","industriais","Fogão Perfil 5, 6 bocas, queimadores duplos","FF965","Aço carbono","#2B2B2B",9,[["Linha","Perfil 5"],["Bocas","6"],["Queimadores","Duplos"],["Pressão","Baixa"],["Grelha","Aço carbono 30×30"]],"ff019",0,"g-ff200","aco","Perfil 5, queimadores duplos","p5g"],["ff007","industriais","Fogão Perfil 5, 2 bocas, queimadores simples e duplos, de mesa","FF007","Aço carbono","#2B2B2B",10,[["Linha","Perfil 5"],["Bocas","2"],["Versão","De mesa"],["Queimadores","Simples e duplos"],["Pressão","Baixa"],["Grelha","Ferro fundido 30×30"]],"",0,"g-ff007","ferro","Perfil 5, queimadores simples e duplos"],["ff009","industriais","Fogão Perfil 5, 2 bocas, queimadores simples e duplos","FF009","Aço carbono","#2B2B2B",10,[["Linha","Perfil 5"],["Queimadores","1 simples e 1 duplo"],["Pressão","Baixa"],["L × A × P","730 × 860 × 465 mm"],["Corpo","Aço carbono"],["Grelha","Ferro fundido 30×30"],["Pintura","Eletrostática"],["Peso","17 kg"]],"ff009",0,"g-ff009","ferro","Perfil 5, queimadores simples e duplos","p5p"],["ff101","industriais","Fogão Perfil 5, 3 bocas, queimadores simples e duplos","FF101","Aço carbono","#2B2B2B",10,[["Linha","Perfil 5"],["Queimadores","2 simples e 1 duplo"],["Pressão","Baixa"],["L × A × P","1070 × 860 × 465 mm"],["Corpo","Aço carbono"],["Grelha","Ferro fundido 30×30"],["Pintura","Eletrostática"],["Peso","22 kg"]],"ff101",0,"g-ff101","ferro","Perfil 5, queimadores simples e duplos","p5p"],["ff011","industriais","Fogão Perfil 5, 4 bocas, queimadores simples e duplos","FF011","Aço carbono","#2B2B2B",10,[["Linha","Perfil 5"],["Queimadores","2 simples e 2 duplos"],["Pressão","Baixa"],["L × A × P","730 × 860 × 795 mm"],["Corpo","Aço carbono"],["Grelha","Ferro fundido 30×30"],["Pintura","Eletrostática"]],"ff011",0,"g-ff011","ferro","Perfil 5, queimadores simples e duplos","p5g"],["ff170","industriais","Fogão Perfil 5, 4 bocas, queimadores simples e duplos, com chapa","FF170","Aço carbono","#2B2B2B",10,[["Linha","Perfil 5"],["Bocas","4"],["Queimadores","Simples e duplos"],["Pressão","Baixa"],["Grelha","Ferro fundido 30×30"],["Chapa","Sim"]],"",0,"g-ff170","ferro","Perfil 5, queimadores simples e duplos","p5g"],["ff019","industriais","Fogão Perfil 5, 6 bocas, queimadores simples e duplos","FF019","Aço carbono","#2B2B2B",10,[["Linha","Perfil 5"],["Queimadores","3 simples e 3 duplos"],["Pressão","Baixa"],["L × A × P","1070 × 860 × 795 mm"],["Corpo","Aço carbono"],["Grelha","Ferro fundido 30×30"],["Pintura","Eletrostática"],["Peso","38 kg"]],"ff019",0,"g-ff019","ferro","Perfil 5, queimadores simples e duplos","p5g"],["ff202","industriais","Fogão Perfil 5, 6 bocas, queimadores simples e duplos, com chapa","FF202","Aço carbono","#2B2B2B",10,[["Linha","Perfil 5"],["Bocas","6"],["Queimadores","Simples e duplos"],["Pressão","Baixa"],["Grelha","Ferro fundido 30×30"],["Chapa","Sim"]],"",0,"g-ff202","ferro","Perfil 5, queimadores simples e duplos","p5g"],["ff031","industriais","Fogão Perfil 5, 8 bocas, queimadores simples e duplos","FF031","Aço carbono","#2B2B2B",10,[["Linha","Perfil 5"],["Bocas","8"],["Queimadores","Simples e duplos"],["Pressão","Baixa"],["Grelha","Ferro fundido 30×30"]],"",0,"g-ff031","ferro","Perfil 5, queimadores simples e duplos"],["ff999","industriais","Fogão Perfil 5, 2 bocas, queimadores simples e duplos, de mesa","FF999","Aço carbono","#2B2B2B",9,[["Linha","Perfil 5"],["Bocas","2"],["Versão","De mesa"],["Queimadores","Simples e duplos"],["Pressão","Baixa"],["Grelha","Aço carbono 30×30"]],"",0,"g-ff007","aco","Perfil 5, queimadores simples e duplos"],["ff998","industriais","Fogão Perfil 5, 2 bocas, queimadores simples e duplos","FF998","Aço carbono","#2B2B2B",9,[["Linha","Perfil 5"],["Bocas","2"],["Queimadores","Simples e duplos"],["Pressão","Baixa"],["Grelha","Aço carbono 30×30"]],"ff009",0,"g-ff009","aco","Perfil 5, queimadores simples e duplos","p5p"],["ff997","industriais","Fogão Perfil 5, 3 bocas, queimadores simples e duplos","FF997","Aço carbono","#2B2B2B",9,[["Linha","Perfil 5"],["Bocas","3"],["Queimadores","Simples e duplos"],["Pressão","Baixa"],["Grelha","Aço carbono 30×30"]],"ff101",0,"g-ff101","aco","Perfil 5, queimadores simples e duplos","p5p"],["ff996","industriais","Fogão Perfil 5, 4 bocas, queimadores simples e duplos","FF996","Aço carbono","#2B2B2B",9,[["Linha","Perfil 5"],["Bocas","4"],["Queimadores","Simples e duplos"],["Pressão","Baixa"],["Grelha","Aço carbono 30×30"]],"ff011",0,"g-ff011","aco","Perfil 5, queimadores simples e duplos","p5g"],["ff995","industriais","Fogão Perfil 5, 4 bocas, queimadores simples e duplos, com chapa","FF995","Aço carbono","#2B2B2B",9,[["Linha","Perfil 5"],["Bocas","4"],["Queimadores","Simples e duplos"],["Pressão","Baixa"],["Grelha","Aço carbono 30×30"],["Chapa","Sim"]],"",0,"g-ff170","aco","Perfil 5, queimadores simples e duplos","p5g"],["ff994","industriais","Fogão Perfil 5, 6 bocas, queimadores simples e duplos","FF994","Aço carbono","#2B2B2B",9,[["Linha","Perfil 5"],["Bocas","6"],["Queimadores","Simples e duplos"],["Pressão","Baixa"],["Grelha","Aço carbono 30×30"]],"ff019",0,"g-ff019","aco","Perfil 5, queimadores simples e duplos","p5g"],["ff993","industriais","Fogão Perfil 5, 6 bocas, queimadores simples e duplos, com chapa","FF993","Aço carbono","#2B2B2B",9,[["Linha","Perfil 5"],["Bocas","6"],["Queimadores","Simples e duplos"],["Pressão","Baixa"],["Grelha","Aço carbono 30×30"],["Chapa","Sim"]],"",0,"g-ff202","aco","Perfil 5, queimadores simples e duplos","p5g"],["ff992","industriais","Fogão Perfil 5, 8 bocas, queimadores simples e duplos","FF992","Aço carbono","#2B2B2B",9,[["Linha","Perfil 5"],["Bocas","8"],["Queimadores","Simples e duplos"],["Pressão","Baixa"],["Grelha","Aço carbono 30×30"]],"",0,"g-ff031","aco","Perfil 5, queimadores simples e duplos"],["ff124","industriais","Fogão Perfil 7, 1 boca, queimador simples","FF124","Aço carbono","#2B2B2B",11,[["Linha","Perfil 7"],["Bocas","1"],["Queimadores","Simples"],["Pressão","Baixa"],["Grelha","Ferro fundido 30×30"]],"",0,"","ferro","Perfil 7, queimadores simples"],["ff146","industriais","Fogão Perfil 7, 2 bocas, queimadores simples","FF146","Aço carbono","#2B2B2B",11,[["Linha","Perfil 7"],["Bocas","2"],["Queimadores","Simples"],["Pressão","Baixa"],["Grelha","Ferro fundido 30×30"]],"ff100",0,"","ferro","Perfil 7, queimadores simples","p7p"],["ff132","industriais","Fogão Perfil 7, 4 bocas, queimadores simples","FF132","Aço carbono","#2B2B2B",11,[["Linha","Perfil 7"],["Bocas","4"],["Queimadores","Simples"],["Pressão","Baixa"],["Grelha","Ferro fundido 30×30"]],"ff109",0,"","ferro","Perfil 7, queimadores simples","p7g"],["ff147","industriais","Fogão Perfil 7, 1 boca, queimador duplo, de mesa","FF147","Aço carbono","#2B2B2B",11,[["Linha","Perfil 7"],["Versão","De mesa"],["Queimadores","1 duplo"],["Pressão","Baixa"],["L × A × P","395 × 155 × 475 mm"],["Corpo","Aço carbono"],["Grelha","Ferro fundido 30×30"],["Pintura","Eletrostática"],["Peso","4,5 kg"]],"ff147",0,"","ferro","Perfil 7, queimadores duplos"],["ff119","industriais","Fogão Perfil 7, 1 boca, queimador duplo","FF119","Aço carbono","#2B2B2B",11,[["Linha","Perfil 7"],["Bocas","1"],["Queimadores","Duplos"],["Pressão","Baixa"],["Grelha","Ferro fundido 30×30"]],"",0,"","ferro","Perfil 7, queimadores duplos"],["ff133","industriais","Fogão Perfil 7, 2 bocas, queimadores duplos","FF133","Aço carbono","#2B2B2B",11,[["Linha","Perfil 7"],["Bocas","2"],["Queimadores","Duplos"],["Pressão","Baixa"],["Grelha","Ferro fundido 30×30"]],"ff100",0,"","ferro","Perfil 7, queimadores duplos","p7p"],["ff128","industriais","Fogão Perfil 7, 3 bocas, queimadores duplos","FF128","Aço carbono","#2B2B2B",11,[["Linha","Perfil 7"],["Bocas","3"],["Queimadores","Duplos"],["Pressão","Baixa"],["Grelha","Ferro fundido 30×30"]],"ff107",0,"","ferro","Perfil 7, queimadores duplos","p7p"],["ff131","industriais","Fogão Perfil 7, 4 bocas, queimadores duplos","FF131","Aço carbono","#2B2B2B",11,[["Linha","Perfil 7"],["Bocas","4"],["Queimadores","Duplos"],["Pressão","Baixa"],["Grelha","Ferro fundido 30×30"]],"ff109",0,"","ferro","Perfil 7, queimadores duplos","p7g"],["ff126","industriais","Fogão Perfil 7, 6 bocas, queimadores duplos","FF126","Aço carbono","#2B2B2B",11,[["Linha","Perfil 7"],["Bocas","6"],["Queimadores","Duplos"],["Pressão","Baixa"],["Grelha","Ferro fundido 30×30"]],"ff114",0,"","ferro","Perfil 7, queimadores duplos","p7g"],["ff153","industriais","Fogão Perfil 7, 8 bocas, queimadores duplos","FF153","Aço carbono","#2B2B2B",11,[["Linha","Perfil 7"],["Bocas","8"],["Queimadores","Duplos"],["Pressão","Baixa"],["Grelha","Ferro fundido 30×30"]],"",0,"","ferro","Perfil 7, queimadores duplos"],["ff105","industriais","Fogão Perfil 7, 2 bocas, queimadores simples e duplos","FF105","Aço carbono","#2B2B2B",11,[["Linha","Perfil 7"],["Queimadores","1 simples e 1 duplo"],["Pressão","Baixa"],["L × A × P","785 × 860 × 480 mm"],["Corpo","Aço carbono"],["Grelha","Ferro fundido 30×30"],["Pintura","Eletrostática"],["Peso","18 kg"]],"ff100",0,"","ferro","Perfil 7, queimadores simples e duplos","p7p"],["ff107","industriais","Fogão Perfil 7, 3 bocas, queimadores simples e duplos","FF107","Aço carbono","#2B2B2B",11,[["Linha","Perfil 7"],["Queimadores","2 simples e 1 duplo"],["Pressão","Baixa"],["L × A × P","1140 × 860 × 480 mm"],["Corpo","Aço carbono"],["Grelha","Ferro fundido 30×30"],["Pintura","Eletrostática"]],"ff107",0,"","ferro","Perfil 7, queimadores simples e duplos","p7p"],["ff109","industriais","Fogão Perfil 7, 4 bocas, queimadores simples e duplos","FF109","Aço carbono","#2B2B2B",11,[["Linha","Perfil 7"],["Queimadores","2 simples e 2 duplos"],["Pressão","Baixa"],["L × A × P","785 × 860 × 830 mm"],["Corpo","Aço carbono"],["Grelha","Ferro fundido 30×30"],["Pintura","Eletrostática"],["Peso","26 kg"]],"ff109",0,"","ferro","Perfil 7, queimadores simples e duplos","p7g"],["ff111","industriais","Fogão Perfil 7, 4 bocas, queimadores simples e duplos, com chapa","FF111","Aço carbono","#2B2B2B",11,[["Linha","Perfil 7"],["Queimadores","2 simples e 2 duplos"],["Pressão","Baixa"],["L × A × P","1140 × 860 × 830 mm"],["Corpo","Aço carbono"],["Grelha","Ferro fundido 30×30"],["Pintura","Eletrostática"],["Peso","43 kg"]],"ff111",0,"","ferro","Perfil 7, queimadores simples e duplos","p7g"],["ff114","industriais","Fogão Perfil 7, 6 bocas, queimadores simples e duplos","FF114","Aço carbono","#2B2B2B",11,[["Linha","Perfil 7"],["Queimadores","3 simples e 3 duplos"],["Pressão","Baixa"],["L × A × P","1140 × 860 × 830 mm"],["Corpo","Aço carbono"],["Grelha","Ferro fundido 30×30"],["Pintura","Eletrostática"],["Peso","41 kg"]],"ff114",0,"","ferro","Perfil 7, queimadores simples e duplos","p7g"],["ff116","industriais","Fogão Perfil 7, 6 bocas, queimadores simples e duplos, com chapa","FF116","Aço carbono","#2B2B2B",11,[["Linha","Perfil 7"],["Queimadores","3 simples e 3 duplos"],["Pressão","Baixa"],["L × A × P","1500 × 860 × 830 mm"],["Corpo","Aço carbono"],["Grelha","Ferro fundido 30×30"],["Pintura","Eletrostática"],["Peso","50 kg"]],"ff116",0,"","ferro","Perfil 7, queimadores simples e duplos","p7g"],["ff168","industriais","Fogão Perfil 7, 8 bocas, queimadores simples e duplos","FF168","Aço carbono","#2B2B2B",11,[["Linha","Perfil 7"],["Bocas","8"],["Queimadores","Simples e duplos"],["Pressão","Baixa"],["Grelha","Ferro fundido 30×30"]],"",0,"","ferro","Perfil 7, queimadores simples e duplos"],["ff503","industriais","Fogão Perfil 8, 2 bocas 40×40, queimadores duplos","FF503","Aço carbono","#2B2B2B",-1,[["Linha","Perfil 8"],["Bocas","2"],["Queimadores","Duplos"],["Pressão","Baixa"],["Grelha","Ferro fundido 40×40"]],"",0,"","ferro","Perfil 8, queimadores duplos"],["p8-3b-qd","industriais","Fogão Perfil 8, 3 bocas 40×40, queimadores duplos","","Aço carbono","#2B2B2B",-1,[["Linha","Perfil 8"],["Bocas","3"],["Queimadores","Duplos"],["Pressão","Baixa"],["Grelha","Ferro fundido 40×40"]],"",0,"","ferro","Perfil 8, queimadores duplos"],["ff527","industriais","Fogão Perfil 8, 4 bocas 40×40, queimadores duplos","FF527","Aço carbono","#2B2B2B",-1,[["Linha","Perfil 8"],["Bocas","4"],["Queimadores","Duplos"],["Pressão","Baixa"],["Grelha","Ferro fundido 40×40"]],"",0,"","ferro","Perfil 8, queimadores duplos"],["ff545","industriais","Fogão Perfil 8, 6 bocas 40×40, queimadores duplos","FF545","Aço carbono","#2B2B2B",-1,[["Linha","Perfil 8"],["Bocas","6"],["Queimadores","Duplos"],["Pressão","Baixa"],["Grelha","Ferro fundido 40×40"]],"",0,"","ferro","Perfil 8, queimadores duplos"],["p8-8b-qd","industriais","Fogão Perfil 8, 8 bocas 40×40, queimadores duplos","","Aço carbono","#2B2B2B",-1,[["Linha","Perfil 8"],["Bocas","8"],["Queimadores","Duplos"],["Pressão","Baixa"],["Grelha","Ferro fundido 40×40"]],"",0,"","ferro","Perfil 8, queimadores duplos"],["ff506","industriais","Fogão Perfil 8, 2 bocas 40×40, queimadores simples e duplos","FF506","Aço carbono","#2B2B2B",-1,[["Linha","Perfil 8"],["Bocas","2"],["Queimadores","Simples e duplos"],["Pressão","Baixa"],["Grelha","Ferro fundido 40×40"]],"",0,"","ferro","Perfil 8, queimadores simples e duplos"],["ff514","industriais","Fogão Perfil 8, 3 bocas 40×40, queimadores simples e duplos","FF514","Aço carbono","#2B2B2B",-1,[["Linha","Perfil 8"],["Bocas","3"],["Queimadores","Simples e duplos"],["Pressão","Baixa"],["Grelha","Ferro fundido 40×40"]],"",0,"","ferro","Perfil 8, queimadores simples e duplos"],["ff520","industriais","Fogão Perfil 8, 4 bocas 40×40, queimadores simples e duplos","FF520","Aço carbono","#2B2B2B",-1,[["Linha","Perfil 8"],["Bocas","4"],["Queimadores","Simples e duplos"],["Pressão","Baixa"],["Grelha","Ferro fundido 40×40"]],"",0,"","ferro","Perfil 8, queimadores simples e duplos"],["ff540","industriais","Fogão Perfil 8, 6 bocas 40×40, queimadores simples e duplos","FF540","Aço carbono","#2B2B2B",-1,[["Linha","Perfil 8"],["Bocas","6"],["Queimadores","Simples e duplos"],["Pressão","Baixa"],["Grelha","Ferro fundido 40×40"]],"",0,"","ferro","Perfil 8, queimadores simples e duplos"],["ff543","industriais","Fogão Perfil 8, 8 bocas 40×40, queimadores simples e duplos","FF543","Aço carbono","#2B2B2B",-1,[["Linha","Perfil 8"],["Bocas","8"],["Queimadores","Simples e duplos"],["Pressão","Baixa"],["Grelha","Ferro fundido 40×40"]],"",0,"","ferro","Perfil 8, queimadores simples e duplos"],["fog6inox","industriais","Fogão inox 6 bocas com forno","","Inox","#9AA0A6",-1,[["Linha","Perfil 5"],["Queimadores","3 simples e 3 duplos"],["L × A × P","1070 × 860 × 795 mm"],["Corpo","Inox"],["Forno","Inox"],["Forno interno","300 × 480 × 580 mm"],["Peso","65 kg"]],"fog6inox",0,"","","Inox"],["fog2inox","industriais","Fogão inox 2 bocas com forno","","Inox","#9AA0A6",-1,[["Linha","Perfil 7"],["Queimadores","2 duplos"],["L × A × P","785 × 860 × 480 mm"],["Corpo","Inox"],["Forno","Inox"],["Forno interno","Inox 30×30"],["Peso","18 kg sem forno"]],"fog2inox",0,"","","Inox"],["ff001","altapressao","Fogão alta pressão Perfil 5, 1 boca 20×20, de mesa","FF001","Aço carbono","#2B2B2B",14,[["Linha","Perfil 5"],["Bocas","1"],["Versão","De mesa"],["Queimadores","Alta pressão"],["Grelha","Ferro fundido 20×20"]],"",0,"","ferro","Perfil 5, grelha 20×20"],["ap-p5-1b-2020","altapressao","Fogão alta pressão Perfil 5, 1 boca 20×20","","Aço carbono","#2B2B2B",14,[["Linha","Perfil 5"],["Bocas","1"],["Queimadores","Alta pressão"],["Grelha","Ferro fundido 20×20"]],"",0,"","ferro","Perfil 5, grelha 20×20"],["ff002","altapressao","Fogão alta pressão Perfil 5, 2 bocas 20×20, de mesa","FF002","Aço carbono","#2B2B2B",14,[["Linha","Perfil 5"],["Bocas","2"],["Versão","De mesa"],["Queimadores","Alta pressão"],["Grelha","Ferro fundido 20×20"]],"",0,"","ferro","Perfil 5, grelha 20×20"],["ff004","altapressao","Fogão alta pressão Perfil 5, 2 bocas 20×20","FF004","Aço carbono","#2B2B2B",14,[["Linha","Perfil 5"],["Bocas","2"],["Queimadores","Alta pressão"],["Grelha","Ferro fundido 20×20"]],"",0,"","ferro","Perfil 5, grelha 20×20"],["ff017","altapressao","Fogão alta pressão Perfil 5, 2 bocas 20×20, especial","FF017","Aço carbono","#2B2B2B",14,[["Linha","Alta pressão"],["Queimadores","Alta pressão"],["L × A × P","650 × 820 × 480 mm"],["Corpo","Aço carbono"],["Grelha","Ferro fundido 20×20"],["Pintura","Eletrostática"],["Peso","12 kg"]],"ff017",0,"","ferro","Perfil 5, grelha 20×20"],["ff103","altapressao","Fogão alta pressão Perfil 5, 1 boca 30×30, de mesa","FF103","Aço carbono","#2B2B2B",14,[["Linha","Alta pressão"],["Versão","De mesa"],["Queimadores","Alta pressão"],["L × A × P","390 × 150 × 465 mm"],["Corpo","Aço carbono"],["Grelha","Ferro fundido 30×30"],["Pintura","Eletrostática"],["Peso","3 kg"]],"ff103",0,"g-ff103","ferro","Perfil 5, grelha 30×30"],["ff140","altapressao","Fogão alta pressão Perfil 5, 1 boca 30×30","FF140","Aço carbono","#2B2B2B",14,[["Linha","Perfil 5"],["Bocas","1"],["Queimadores","Alta pressão"],["Grelha","Ferro fundido 30×30"]],"",0,"g-ff140","ferro","Perfil 5, grelha 30×30"],["ff104","altapressao","Fogão alta pressão Perfil 5, 2 bocas 30×30, de mesa","FF104","Aço carbono","#2B2B2B",14,[["Linha","Perfil 5"],["Bocas","2"],["Versão","De mesa"],["Queimadores","Alta pressão"],["Grelha","Ferro fundido 30×30"]],"",0,"g-ff104","ferro","Perfil 5, grelha 30×30"],["ff014","altapressao","Fogão alta pressão Perfil 5, 2 bocas 30×30","FF014","Aço carbono","#2B2B2B",14,[["Linha","Alta pressão"],["Queimadores","Alta pressão"],["L × A × P","730 × 860 × 465 mm"],["Corpo","Aço carbono"],["Grelha","Ferro fundido 30×30"],["Pintura","Eletrostática"],["Peso","17 kg"]],"ff014",0,"g-ff014","ferro","Perfil 5, grelha 30×30"],["ff015","altapressao","Fogão alta pressão Perfil 5, 3 bocas 30×30","FF015","Aço carbono","#2B2B2B",14,[["Linha","Perfil 5"],["Bocas","3"],["Queimadores","Alta pressão"],["Grelha","Ferro fundido 30×30"]],"",0,"g-ff015","ferro","Perfil 5, grelha 30×30"],["ff016","altapressao","Fogão alta pressão Perfil 5, 4 bocas 30×30","FF016","Aço carbono","#2B2B2B",14,[["Linha","Alta pressão"],["Queimadores","Alta pressão"],["L × A × P","730 × 860 × 465 mm"],["Corpo","Aço carbono"],["Grelha","Ferro fundido 30×30"],["Pintura","Eletrostática"],["Peso","24,5 kg"]],"ff016",0,"g-ff016","ferro","Perfil 5, grelha 30×30"],["ff018","altapressao","Fogão alta pressão Perfil 5, 6 bocas 30×30","FF018","Aço carbono","#2B2B2B",14,[["Linha","Perfil 5"],["Bocas","6"],["Queimadores","Alta pressão"],["Grelha","Ferro fundido 30×30"]],"",0,"g-ff018","ferro","Perfil 5, grelha 30×30"],["ff024","altapressao","Fogão alta pressão Perfil 5, 8 bocas 30×30","FF024","Aço carbono","#2B2B2B",14,[["Linha","Perfil 5"],["Bocas","8"],["Queimadores","Alta pressão"],["Grelha","Ferro fundido 30×30"]],"",0,"g-ff024","ferro","Perfil 5, grelha 30×30"],["ff958","altapressao","Fogão alta pressão Perfil 5, 1 boca 30×30, de mesa","FF958","Aço carbono","#2B2B2B",14,[["Linha","Perfil 5"],["Bocas","1"],["Versão","De mesa"],["Queimadores","Alta pressão"],["Grelha","Aço carbono 30×30"]],"ff103",0,"g-ff103","aco","Perfil 5, grelha 30×30"],["ff957","altapressao","Fogão alta pressão Perfil 5, 1 boca 30×30","FF957","Aço carbono","#2B2B2B",14,[["Linha","Perfil 5"],["Bocas","1"],["Queimadores","Alta pressão"],["Grelha","Aço carbono 30×30"]],"",0,"g-ff140","aco","Perfil 5, grelha 30×30"],["ff956","altapressao","Fogão alta pressão Perfil 5, 2 bocas 30×30, de mesa","FF956","Aço carbono","#2B2B2B",14,[["Linha","Perfil 5"],["Bocas","2"],["Versão","De mesa"],["Queimadores","Alta pressão"],["Grelha","Aço carbono 30×30"]],"",0,"g-ff104","aco","Perfil 5, grelha 30×30"],["ff955","altapressao","Fogão alta pressão Perfil 5, 2 bocas 30×30","FF955","Aço carbono","#2B2B2B",14,[["Linha","Perfil 5"],["Bocas","2"],["Queimadores","Alta pressão"],["Grelha","Aço carbono 30×30"]],"ff014",0,"g-ff014","aco","Perfil 5, grelha 30×30"],["ff954","altapressao","Fogão alta pressão Perfil 5, 3 bocas 30×30","FF954","Aço carbono","#2B2B2B",14,[["Linha","Perfil 5"],["Bocas","3"],["Queimadores","Alta pressão"],["Grelha","Aço carbono 30×30"]],"",0,"g-ff015","aco","Perfil 5, grelha 30×30"],["ff953","altapressao","Fogão alta pressão Perfil 5, 4 bocas 30×30","FF953","Aço carbono","#2B2B2B",14,[["Linha","Perfil 5"],["Bocas","4"],["Queimadores","Alta pressão"],["Grelha","Aço carbono 30×30"]],"ff016",0,"g-ff016","aco","Perfil 5, grelha 30×30"],["ff952","altapressao","Fogão alta pressão Perfil 5, 6 bocas 30×30","FF952","Aço carbono","#2B2B2B",14,[["Linha","Perfil 5"],["Bocas","6"],["Queimadores","Alta pressão"],["Grelha","Aço carbono 30×30"]],"",0,"g-ff018","aco","Perfil 5, grelha 30×30"],["ff951","altapressao","Fogão alta pressão Perfil 5, 8 bocas 30×30","FF951","Aço carbono","#2B2B2B",14,[["Linha","Perfil 5"],["Bocas","8"],["Queimadores","Alta pressão"],["Grelha","Aço carbono 30×30"]],"",0,"g-ff024","aco","Perfil 5, grelha 30×30"],["ff134","altapressao","Fogão alta pressão Perfil 7, 1 boca 30×30, de mesa","FF134","Aço carbono","#2B2B2B",14,[["Linha","Perfil 7"],["Bocas","1"],["Versão","De mesa"],["Queimadores","Alta pressão"],["Grelha","Ferro fundido 30×30"]],"",0,"","ferro","Perfil 7, grelha 30×30"],["ff161","altapressao","Fogão alta pressão Perfil 7, 1 boca 30×30","FF161","Aço carbono","#2B2B2B",14,[["Linha","Perfil 7"],["Bocas","1"],["Queimadores","Alta pressão"],["Grelha","Ferro fundido 30×30"]],"",0,"","ferro","Perfil 7, grelha 30×30"],["ff135","altapressao","Fogão alta pressão Perfil 7, 2 bocas 30×30, de mesa","FF135","Aço carbono","#2B2B2B",14,[["Linha","Perfil 7"],["Bocas","2"],["Versão","De mesa"],["Queimadores","Alta pressão"],["Grelha","Ferro fundido 30×30"]],"",0,"","ferro","Perfil 7, grelha 30×30"],["ff122","altapressao","Fogão alta pressão Perfil 7, 2 bocas 30×30","FF122","Aço carbono","#2B2B2B",14,[["Linha","Perfil 7"],["Bocas","2"],["Queimadores","Alta pressão"],["Grelha","Ferro fundido 30×30"]],"",0,"","ferro","Perfil 7, grelha 30×30"],["ff127","altapressao","Fogão alta pressão Perfil 7, 3 bocas 30×30","FF127","Aço carbono","#2B2B2B",14,[["Linha","Perfil 7"],["Bocas","3"],["Queimadores","Alta pressão"],["Grelha","Ferro fundido 30×30"]],"",0,"","ferro","Perfil 7, grelha 30×30"],["ff121","altapressao","Fogão alta pressão Perfil 7, 4 bocas 30×30","FF121","Aço carbono","#2B2B2B",14,[["Linha","Perfil 7"],["Bocas","4"],["Queimadores","Alta pressão"],["Grelha","Ferro fundido 30×30"]],"",0,"","ferro","Perfil 7, grelha 30×30"],["ff201","altapressao","Fogão alta pressão Perfil 7, 4 bocas 30×30, com chapa","FF201","Aço carbono","#2B2B2B",14,[["Linha","Perfil 7"],["Bocas","4"],["Queimadores","Alta pressão"],["Grelha","Ferro fundido 30×30"],["Chapa","Sim"]],"",0,"","ferro","Perfil 7, grelha 30×30"],["ff125","altapressao","Fogão alta pressão Perfil 7, 6 bocas 30×30","FF125","Aço carbono","#2B2B2B",14,[["Linha","Perfil 7"],["Bocas","6"],["Queimadores","Alta pressão"],["Grelha","Ferro fundido 30×30"]],"",0,"","ferro","Perfil 7, grelha 30×30"],["ff511","altapressao","Fogão alta pressão Perfil 8, 3 bocas 40×40","FF511","Aço carbono","#2B2B2B",-1,[["Linha","Perfil 8"],["Bocas","3"],["Queimadores","Alta pressão"],["Grelha","Ferro fundido 40×40"]],"",0,"","ferro","Perfil 8, grelha 40×40"],["ff546","altapressao","Fogão alta pressão Perfil 8, 4 bocas 40×40","FF546","Aço carbono","#2B2B2B",-1,[["Linha","Perfil 8"],["Bocas","4"],["Queimadores","Alta pressão"],["Grelha","Ferro fundido 40×40"]],"",0,"","ferro","Perfil 8, grelha 40×40"],["ff529","altapressao","Fogão alta pressão Perfil 8, 6 bocas 40×40","FF529","Aço carbono","#2B2B2B",-1,[["Linha","Perfil 8"],["Bocas","6"],["Queimadores","Alta pressão"],["Grelha","Ferro fundido 40×40"]],"",0,"","ferro","Perfil 8, grelha 40×40"],["ap-p8-4b-qsqd","altapressao","Fogão alta pressão Perfil 8, 4 bocas 40×40, queimadores simples e duplos","","Aço carbono","#2B2B2B",-1,[["Linha","Perfil 8"],["Bocas","4"],["Queimadores","Alta pressão, simples e duplos"],["Grelha","Ferro fundido 40×40"]],"",0,"","ferro","Perfil 8, grelha 40×40"],["cmp-carbono","camping","Fogão camping aço carbono","F01BAMP","Aço carbono","#2B2B2B",5,[["Queimadores","Alta pressão"],["L × A × P","27 × 13 × 27"],["Corpo","Reforçado"],["Grelha","Aço carbono"],["Pintura","Eletrostática"],["Peso","1,320 kg"]],"cmp-carbono",0,"","",""],["cmp-inox","camping","Fogão camping inox","F01BCAMINOX","Inox","#9AA0A6",5,[["Queimadores","Alta pressão"],["L × A × P","27 × 13 × 27"],["Corpo","Reforçado"],["Grelha","Aço carbono"],["Pintura","Eletrostática"],["Peso","1,320 kg"]],"cmp-inox",0,"","",""],["cmp-vermelho","camping","Fogão camping vermelho","F01BCAMPV","Vermelho","#E3262E",5,[["Queimadores","Alta pressão"],["L × A × P","27 × 13 × 27"],["Corpo","Reforçado"],["Grelha","Aço carbono"],["Pintura","Eletrostática"],["Peso","1,320 kg"]],"cmp-vermelho",0,"","",""],["cmp-azul","camping","Fogão camping azul Itatiaia","F01BCAMPA","Azul Itatiaia","#4FC3E8",5,[["Queimadores","Alta pressão"],["L × A × P","27 × 13 × 27"],["Corpo","Reforçado"],["Grelha","Aço carbono"],["Pintura","Eletrostática"],["Peso","1,320 kg"]],"cmp-azul",0,"","",""],["ff152ti","fornos","Forno cavalete 86 litros, tampa de inox","FF152TI","Aço carbono","#2B2B2B",-1,[["Capacidade","86 litros"],["Tampa","Tampa de inox"]],"",0,"","",""],["ff152tv","fornos","Forno cavalete 86 litros, tampa de vidro","FF152TV","Aço carbono","#2B2B2B",-1,[["Capacidade","86 litros"],["Tampa","Tampa de vidro"]],"",0,"","",""],["ff022","fornos","Forno cavalete 115 litros, tampa de inox","FF022TI","Aço carbono","#2B2B2B",-1,[["Capacidade","115 litros"],["Tampa","Tampa de inox"],["Medida externa L × A × P","580 × 1190 × 930 mm"],["Medida interna L × A × P","480 × 300 × 800 mm"],["Porta","Aço inox"],["Corpo","Aço carbono"],["Pintura","Eletrostática"],["Peso","31 kg"]],"ff022",0,"","",""],["ff022tv","fornos","Forno cavalete 115 litros, tampa de vidro","FF022TV","Aço carbono","#2B2B2B",-1,[["Capacidade","115 litros"],["Tampa","Tampa de vidro"],["Medida externa L × A × P","580 × 1190 × 930 mm"],["Medida interna L × A × P","480 × 300 × 800 mm"],["Porta","Aço inox"],["Corpo","Aço carbono"],["Pintura","Eletrostática"],["Peso","31 kg"]],"ff022tv",0,"","",""],["ff162","fornosavulsos","Forno avulso pequeno, tampa pintada (Perfil 5)","FF162","Aço carbono","#2B2B2B",-1,[["Tamanho","Pequeno"],["Tampa","Pintada"],["Para fogões","Perfil 5"]],"",0,"","",""],["ff162ti","fornosavulsos","Forno avulso pequeno, tampa de inox (Perfil 5)","FF162TI","Aço carbono","#2B2B2B",-1,[["Tamanho","Pequeno"],["Tampa","Inox"],["Para fogões","Perfil 5"]],"",0,"","",""],["ff162tv","fornosavulsos","Forno avulso pequeno, tampa de vidro (Perfil 5)","FF162TV","Aço carbono","#2B2B2B",-1,[["Tamanho","Pequeno"],["Tampa","Vidro"],["Para fogões","Perfil 5"]],"",0,"","",""],["ff164","fornosavulsos","Forno avulso pequeno, tampa de inox (Perfil 7)","FF164","Aço carbono","#2B2B2B",-1,[["Tamanho","Pequeno"],["Tampa","Inox"],["Para fogões","Perfil 7"]],"",0,"","",""],["ff164tv","fornosavulsos","Forno avulso pequeno, tampa de vidro (Perfil 7)","FF164TV","Aço carbono","#2B2B2B",-1,[["Tamanho","Pequeno"],["Tampa","Vidro"],["Para fogões","Perfil 7"],["Observação","Para fogões de 2 e 3 bocas"]],"",0,"","",""],["ff163","fornosavulsos","Forno avulso grande, tampa pintada (Perfil 5)","FF163","Aço carbono","#2B2B2B",-1,[["Tamanho","Grande"],["Tampa","Pintada"],["Para fogões","Perfil 5"]],"",0,"","",""],["ff163ti","fornosavulsos","Forno avulso grande, tampa de inox (Perfil 5)","FF163TI","Aço carbono","#2B2B2B",-1,[["Tamanho","Grande"],["Tampa","Inox"],["Para fogões","Perfil 5"],["Observação","220°"]],"",0,"","",""],["ff163tv","fornosavulsos","Forno avulso grande, tampa de vidro (Perfil 5)","FF163TV","Aço carbono","#2B2B2B",-1,[["Tamanho","Grande"],["Tampa","Vidro"],["Para fogões","Perfil 5"]],"",0,"","",""],["ff163tv-i","fornosavulsos","Forno avulso grande em inox, tampa de vidro (Perfil 5)","FF163TV-I","Aço carbono","#2B2B2B",-1,[["Tamanho","Grande"],["Tampa","Vidro"],["Para fogões","Perfil 5"],["Observação","Em inox"]],"",0,"","",""],["ff165","fornosavulsos","Forno avulso grande, tampa pintada (Perfil 7)","FF165","Aço carbono","#2B2B2B",-1,[["Tamanho","Grande"],["Tampa","Pintada"],["Para fogões","Perfil 7"],["Observação","Com lã de vidro"]],"",0,"","",""],["ff165tv","fornosavulsos","Forno avulso grande, tampa de vidro (Perfil 7)","FF165TV","Aço carbono","#2B2B2B",-1,[["Tamanho","Grande"],["Tampa","Vidro"],["Para fogões","Perfil 7"],["Observação","250°"]],"",0,"","",""],["tacho-14","tacho","Tacho fritador nº 14","","Aço carbono","#2B2B2B",-1,[["Número","14"]],"",0,"","",""],["tacho-16","tacho","Tacho fritador nº 16","","Aço carbono","#2B2B2B",-1,[["Número","16"]],"",0,"","",""],["frit-6","tacho","Fritador a gás em aço carbono, nº 14, 6 litros","FRIT-6","Aço carbono","#2B2B2B",-1,[["Material","Aço carbono"],["Tacho","Nº 14"],["Capacidade","6 litros"],["Acompanha","Tacho e suporte"]],"",0,"","",""],["frit-6i","tacho","Fritador a gás em aço inox, nº 14, 6 litros","FRIT-6I","Inox","#9AA0A6",-1,[["Material","Aço inox"],["Tacho","Nº 14"],["Capacidade","6 litros"],["Acompanha","Tacho e suporte"]],"",0,"","",""],["frit40","tacho","Tacho fritador a gás","FRIT-40","Inox","#9AA0A6",6,[["Queimadores","Alta pressão, em caulim de 120 mm"],["A × L × P","90 × 45 × 50 cm"],["Corpo","Aço inox"],["Tacho","Aço carbono esmaltado"],["Peso bruto","9 kg"],["Acompanha","Mangueira e válvula de alta pressão"]],"frit40",0,"","",""],["snd-4040sndp","sanduicheiras","Sanduicheira 40 cm com prensa","4040SNDP","Aço inox","#9AA0A6",2,[["A × L × P","43 × 13 × 45 cm"],["Corpo","Aço inox"],["Chapa","Aço 1/8 × 3,10 mm"],["Prensa","Aço carbono, com puxador em madeira"],["Peso","11 kg"]],"snd-4040sndp",0,"","",""],["snd-4060sndp","sanduicheiras","Sanduicheira 60 cm com prensa","4060SNDP","Aço inox","#9AA0A6",2,[["A × L × P","63 × 13 × 45 cm"],["Corpo","Aço inox"],["Chapa","Aço 1/8 × 3,10 mm"],["Prensa","Aço carbono, com puxador em madeira"],["Peso","13 kg"]],"snd-4060sndp",0,"","",""],["snd-4080sndp","sanduicheiras","Sanduicheira 80 cm com prensa","4080SNDP","Aço inox","#9AA0A6",2,[["A × L × P","83 × 13 × 45 cm"],["Corpo","Aço inox"],["Chapa","Aço 1/8 × 3,10 mm"],["Prensa","Aço carbono, com puxador em madeira"],["Peso","15 kg"]],"snd-4080sndp",0,"","",""],["snd-4040snd","sanduicheiras","Sanduicheira 40 cm sem prensa","4040SND","Aço inox","#9AA0A6",2,[["A × L × P","43 × 10 × 45 cm"],["Corpo","Aço inox"],["Chapa","Aço 1/8 × 3,10 mm"],["Prensa","Não acompanha"],["Peso","7 kg"]],"snd-4040snd",0,"","",""],["snd-4060snd","sanduicheiras","Sanduicheira 60 cm sem prensa","4060SND","Aço inox","#9AA0A6",2,[["A × L × P","63 × 10 × 45 cm"],["Corpo","Aço inox"],["Chapa","Aço 1/8 × 3,10 mm"],["Prensa","Não acompanha"],["Peso","9 kg"]],"snd-4060snd",0,"","",""],["snd-4080snd","sanduicheiras","Sanduicheira 80 cm sem prensa","4080SND","Aço inox","#9AA0A6",2,[["A × L × P","83 × 10 × 45 cm"],["Corpo","Aço inox"],["Chapa","Aço 1/8 × 3,10 mm"],["Prensa","Não acompanha"],["Peso","11 kg"]],"snd-4080snd",0,"","",""],["chp-4550cl","chapeiras","Chapa bifeteira Classic 450","4550CL","Aço inox","#9AA0A6",1,[["L × A × P","45,5 × 24 × 52 cm"],["Corpo","Aço inox"],["Chapa","Aço 3/16 × 4,76 mm"],["Peso","16 kg"]],"chp-4550cl",0,"","",""],["chp-6550cl","chapeiras","Chapa bifeteira Classic 650","6550CL","Aço inox","#9AA0A6",1,[["L × A × P","65,5 × 24 × 52 cm"],["Corpo","Aço inox"],["Chapa","Aço 3/16 × 4,76 mm"],["Peso","21 kg"]],"chp-6550cl",0,"","",""],["chp-8550cl","chapeiras","Chapa bifeteira Classic 850","8550CL","Aço inox","#9AA0A6",1,[["L × A × P","85 × 24 × 52 cm"],["Corpo","Aço inox"],["Chapa","Aço 3/16 × 4,76 mm"],["Peso","26 kg"]],"chp-8550cl",0,"","",""],["chp-1050cl","chapeiras","Chapa bifeteira Classic 1050","1050CL","Aço inox","#9AA0A6",1,[["L × A × P","105,5 × 24 × 52 cm"],["Corpo","Aço inox"],["Chapa","Aço 1/4 × 6,3 mm"],["Peso","33 kg"]],"chp-1050cl",0,"","",""],["chp-1250cl","chapeiras","Chapa bifeteira Classic 1250","1250CL","Aço inox","#9AA0A6",1,[["L × A × P","125,5 × 24 × 52 cm"],["Corpo","Aço inox"],["Chapa","Aço 1/4 × 6,3 mm"],["Peso","48 kg"]],"chp-1250cl",0,"","",""],["dsc-fd001","disco","Disco de arado 30 cm","FD001","Aço carbono","#2B2B2B",8,[["Cabo","Madeira"],["Disco","Aço carbono"],["Espessura do disco","2 mm"],["Tamanho do disco","30 cm"],["Disco e cabo","60 cm"]],"dsc-fd001",0,"","",""],["dsc-fd002","disco","Disco de arado 36 cm","FD002","Aço carbono","#2B2B2B",8,[["Cabo","Madeira"],["Disco","Aço carbono"],["Espessura do disco","2 mm"],["Tamanho do disco","36 cm"],["Disco e cabo","60 cm"]],"dsc-fd002",0,"","",""],["dsc-fd0040","disco","Disco de arado 40 cm","FD004","Aço carbono","#2B2B2B",8,[["Cabo","Madeira"],["Disco","Aço carbono"],["Espessura do disco","2 mm"],["Tamanho do disco","40 cm"],["Disco e cabo","60 cm"]],"dsc-fd0040",0,"","",""],["dsc-fd003","disco","Disco de arado 47 cm","FD003","Aço carbono","#2B2B2B",8,[["Cabo","Madeira"],["Disco","Aço carbono"],["Espessura do disco","2 mm"],["Tamanho do disco","47 cm"],["Disco e cabo","60 cm"]],"dsc-fd003",0,"","",""],["pic-fp001","picadores","Picador de legumes pequeno","FP001","Preto craqueado","#2B2B2B",13,[["Uso","Residencial"],["Corpo","Alumínio fundido"],["Cabo","Alumínio fundido"],["Basculante","Alumínio fundido"],["Pintura","Eletrostática (preto craqueado)"],["Colunas","Tubo de aço 5/8"],["Facas","Aço inox, padrão 10 mm"],["Fixação","Pés em tubo de aço 1/2"],["A × L × P","39 × 18 × 27,5 cm"],["Peso líquido","0,955 kg"]],"pic-fp001",0,"","",""],["pic-fp002","picadores","Picador de legumes médio","FP002","Preto craqueado","#2B2B2B",13,[["Uso","Comercial"],["Corpo","Alumínio fundido"],["Cabo","Alumínio fundido"],["Basculante","Alumínio fundido"],["Pintura","Eletrostática (preto craqueado)"],["Colunas","Tubo de aço 5/8"],["Facas","Aço inox, padrão 10 mm"],["Fixação","Pés em tubo de aço 1/2"],["A × L × P","51 × 29 × 38 cm"],["Peso líquido","1,975 kg"]],"pic-fp002",0,"","",""],["pic-fp003","picadores","Picador de legumes grande","FP003","Preto craqueado","#2B2B2B",13,[["Uso","Comercial"],["Corpo","Alumínio fundido"],["Cabo","Alumínio fundido"],["Basculante","Alumínio fundido"],["Pintura","Eletrostática (preto craqueado)"],["Colunas","Tubo de aço 5/8"],["Facas","Aço inox, padrão 10 mm"],["Fixação","Tripé soldado em tubo de aço 5/8"],["A × L × P","1,14 × 32 × 47 cm"],["Peso líquido","3,400 kg"]],"pic-fp003",0,"","",""],["eng-p30","engenho","Engenho com 2 rolos","P-30","Azul","#27356B",4,[["A × L × P","28 × 25 × 25 cm"],["Peso","5,120 kg"],["Material","Moenda em alumínio, lateral em chapa de aço, engrenagem em ferro fundido"]],"eng-p30",0,"","",""],["eng-p60","engenho","Engenho com 3 rolos","P-60","Azul","#27356B",4,[["A × L × P","25 × 25 × 28 cm"],["Peso","9,010 kg"],["Material","Moenda em alumínio, lateral em chapa de aço, engrenagem em ferro fundido"],["Produção média","40 litros por hora"]],"eng-p60",0,"","",""],["mpi-1360p","mesas","Mesa de panificação com paneleiro MPI 1360P","MPI-1360P","Inox","#9AA0A6",15,[["Tampo","Aço inox 430"],["Estrutura","Aço carbono"],["Pintura","Eletrostática"],["Pés","Emborrachados"],["Paneleiro","Sim"],["Medidas","1300 × 600 × 840 mm"]],"mesa-com",0,"","",""],["mpi-1660p","mesas","Mesa de panificação com paneleiro MPI 1660P","MPI-1660P","Inox","#9AA0A6",15,[["Tampo","Aço inox 430"],["Estrutura","Aço carbono"],["Pintura","Eletrostática"],["Pés","Emborrachados"],["Paneleiro","Sim"],["Medidas","1600 × 600 × 840 mm"]],"mesa-com",0,"","",""],["mpi-1860p","mesas","Mesa de panificação com paneleiro MPI 1860P","MPI-1860P","Inox","#9AA0A6",15,[["Tampo","Aço inox 430"],["Estrutura","Aço carbono"],["Pintura","Eletrostática"],["Pés","Emborrachados"],["Paneleiro","Sim"],["Medidas","1800 × 600 × 840 mm"]],"mesa-com",0,"","",""],["mpi-1360","mesas","Mesa de panificação sem paneleiro MPI 1360","MPI-1360","Inox","#9AA0A6",15,[["Tampo","Aço inox 430"],["Estrutura","Aço carbono"],["Pintura","Eletrostática"],["Pés","Emborrachados"],["Paneleiro","Não"],["Medidas","1300 × 600 × 840 mm"]],"mesa-sem",0,"","",""],["mpi-1660","mesas","Mesa de panificação sem paneleiro MPI 1660","MPI-1660","Inox","#9AA0A6",15,[["Tampo","Aço inox 430"],["Estrutura","Aço carbono"],["Pintura","Eletrostática"],["Pés","Emborrachados"],["Paneleiro","Não"],["Medidas","1600 × 600 × 840 mm"]],"mesa-sem",0,"","",""],["mpi-1860","mesas","Mesa de panificação sem paneleiro MPI 1860","MPI-1860","Inox","#9AA0A6",15,[["Tampo","Aço inox 430"],["Estrutura","Aço carbono"],["Pintura","Eletrostática"],["Pés","Emborrachados"],["Paneleiro","Não"],["Medidas","1800 × 600 × 840 mm"]],"mesa-sem",0,"","",""],["lanca-1m","lanca","Lança-chamas 1 m","LC1M","Preto","#231F20",16,[["Cabo","Plástico ABS"],["Bocal","Zincado"],["Mangueira","1 metro"],["Registro","Fechamento de gás"],["Registros","1"]],"lanca-1m",0,"","",""],["lanca-2m","lanca","Lança-chamas 2 m","LC2M","Preto","#231F20",16,[["Cabo","Plástico ABS"],["Bocal","Zincado"],["Mangueira","2 metros"],["Registro","Fechamento de gás"],["Registros","2"]],"lanca-2m",0,"","",""],["kitap","lanca","Mangueira de alta pressão","KIT-AP","Preto","#231F20",7,[["Tubo interno","PVC flexível"],["Registro","Fechamento de gás"],["Uso","Fogões de alta pressão"]],"kitap",0,"","",""],["bqa-br","banquetas","Banqueta alta branca","BQA33CE-BR","Branco","#F4F4F2",0,[["Altura","95 cm"],["Largura","38 cm"],["Peso","4,200 kg"],["Encosto","Sim"],["Pés","Emborrachados"],["Código na tabela de preços","CBA32EPC"]],"bqa-br",0,"","",""],["bqa-pt","banquetas","Banqueta alta preta","BQA33CE-PT","Preto","#231F20",0,[["Altura","95 cm"],["Largura","38 cm"],["Peso","4,200 kg"],["Encosto","Sim"],["Pés","Emborrachados"],["Código na tabela de preços","CBA32EPC"]],"bqa-pt",0,"","",""],["bqb-pt","banquetas","Banqueta baixa preta","BQB33CE-PT","Preto","#231F20",3,[["Altura","45 cm"],["Largura","30 cm"],["Profundidade","42 cm"],["Assento","Napa"],["Pintura","Eletrostática"],["Pés","Emborrachados"],["Código na tabela de preços","006.01.0001"]],"bqb-pt",0,"","",""],["bqb-br","banquetas","Banqueta baixa branca","BQB33CE-BR","Branco","#F4F4F2",3,[["Altura","45 cm"],["Largura","30 cm"],["Profundidade","42 cm"],["Assento","Napa"],["Pintura","Eletrostática"],["Pés","Emborrachados"],["Código na tabela de preços","006.01.0001"]],"bqb-br",0,"","",""],["cab-br","cabideiros","Cabideiro branco","CAB-01","Branco","#F4F4F2",12,[["Altura","1,5 m"],["Largura","23 cm"],["Material","Aço carbono"]],"cab-br",0,"","",""],["cab-pt","cabideiros","Cabideiro preto","CAB-02","Preto","#231F20",12,[["Altura","1,5 m"],["Largura","23 cm"],["Material","Aço carbono"]],"cab-pt",0,"","",""],["prat-3","prateleiras","Prateleira de 3 bandejas","PRAT-3","Sem cor informada","#9AA0A6",-1,[["Bandejas","3"]],"",0,"","",""],["prat-4","prateleiras","Prateleira de 4 bandejas","","Sem cor informada","#9AA0A6",-1,[["Bandejas","4"]],"",0,"","",""],["prat-5","prateleiras","Prateleira de 5 bandejas","","Sem cor informada","#9AA0A6",-1,[["Bandejas","5"]],"",0,"","",""],["port-pet","portaopet","Portão pet 60 cm","PORT-PET","Sem cor informada","#9AA0A6",-1,[["Folha","60 cm"],["Extensor","20 cm"]],"",0,"","",""]];
const FORNOS_POR = {"p5p":["ff162","ff162ti","ff162tv"],"p7p":["ff164","ff164tv"],"p5g":["ff163","ff163ti","ff163tv","ff163tv-i"],"p7g":["ff165","ff165tv"]};
const CATEGORIAS = [["colors","Linha Colors"],["industriais","Fogões baixa pressão"],["altapressao","Fogões alta pressão"],["camping","Fogões camping"],["fornos","Fornos cavalete"],["fornosavulsos","Fornos avulsos"],["tacho","Tachos fritadores"],["sanduicheiras","Sanduicheiras"],["chapeiras","Chapeiras"],["disco","Discos de arado"],["picadores","Picadores de legumes"],["engenho","Engenhos"],["mesas","Mesas de panificação"],["lanca","Lança-chamas e mangueiras"],["banquetas","Banquetas"],["cabideiros","Cabideiros"],["prateleiras","Prateleiras"],["portaopet","Portão pet"]];

const IMG = {"bige": "img/bige.webp", "carlos": "img/carlos.webp", "carlos_hi": "img/carlos_hi.webp", "close_carlos": "img/close_carlos.webp", "close_helena": "img/close_helena.webp", "close_rosa": "img/close_rosa.webp", "cover": "img/cover.webp", "dirce": "img/dirce.webp", "helena": "img/helena.webp", "idalina": "img/idalina.webp", "l_alta": "img/l_alta.webp", "l_banqueta": "img/l_banqueta.webp", "l_chapa": "img/l_chapa.webp", "l_disco": "img/l_disco.webp", "l_engenho": "img/l_engenho.webp", "l_forno": "img/l_forno.webp", "l_forno2": "img/l_forno2.webp", "l_ind5": "img/l_ind5.webp", "l_ind7": "img/l_ind7.webp", "l_inox": "img/l_inox.webp", "l_lanca": "img/l_lanca.webp", "l_mangueira": "img/l_mangueira.webp", "l_mesa": "img/l_mesa.webp", "l_picador": "img/l_picador.webp", "l_sand": "img/l_sand.webp", "l_tacho": "img/l_tacho.webp", "lair": "img/lair.webp", "mateus": "img/mateus.webp", "meire": "img/meire.webp", "rosa": "img/rosa.webp", "zeze": "img/zeze.webp", "zilda": "img/zilda.webp", "zilda_hi": "img/zilda_hi.webp", "c_bqa-br": "img/c_bqa-br.webp", "c_bqa-pt": "img/c_bqa-pt.webp", "c_bqb-br": "img/c_bqb-br.webp", "c_bqb-pt": "img/c_bqb-pt.webp", "c_cab-br": "img/c_cab-br.webp", "c_cab-pt": "img/c_cab-pt.webp", "c_chp-1050cl": "img/c_chp-1050cl.webp", "c_chp-1250cl": "img/c_chp-1250cl.webp", "c_chp-4550cl": "img/c_chp-4550cl.webp", "c_chp-6550cl": "img/c_chp-6550cl.webp", "c_chp-8550cl": "img/c_chp-8550cl.webp", "c_cmp-azul": "img/c_cmp-azul.webp", "c_cmp-carbono": "img/c_cmp-carbono.webp", "c_cmp-inox": "img/c_cmp-inox.webp", "c_cmp-vermelho": "img/c_cmp-vermelho.webp", "c_dsc-fd001": "img/c_dsc-fd001.webp", "c_dsc-fd002": "img/c_dsc-fd002.webp", "c_dsc-fd003": "img/c_dsc-fd003.webp", "c_dsc-fd0040": "img/c_dsc-fd0040.webp", "c_eng-p30": "img/c_eng-p30.webp", "c_eng-p60": "img/c_eng-p60.webp", "c_ff009": "img/c_ff009.webp", "c_ff011": "img/c_ff011.webp", "c_ff014": "img/c_ff014.webp", "c_ff016": "img/c_ff016.webp", "c_ff017": "img/c_ff017.webp", "c_ff019": "img/c_ff019.webp", "c_ff022": "img/c_ff022.webp", "c_ff022tv": "img/c_ff022tv.webp", "c_ff100": "img/c_ff100.webp", "c_ff101": "img/c_ff101.webp", "c_ff103": "img/c_ff103.webp", "c_ff107": "img/c_ff107.webp", "c_ff109": "img/c_ff109.webp", "c_ff111": "img/c_ff111.webp", "c_ff114": "img/c_ff114.webp", "c_ff116": "img/c_ff116.webp", "c_ff143": "img/c_ff143.webp", "c_ff147": "img/c_ff147.webp", "c_fog2inox": "img/c_fog2inox.webp", "c_fog6inox": "img/c_fog6inox.webp", "c_frit40": "img/c_frit40.webp", "c_kitap": "img/c_kitap.webp", "c_lanca-1m": "img/c_lanca-1m.webp", "c_lanca-2m": "img/c_lanca-2m.webp", "c_mesa-com": "img/c_mesa-com.webp", "c_mesa-sem": "img/c_mesa-sem.webp", "c_pic-fp001": "img/c_pic-fp001.webp", "c_pic-fp002": "img/c_pic-fp002.webp", "c_pic-fp003": "img/c_pic-fp003.webp", "c_snd-4040snd": "img/c_snd-4040snd.webp", "c_snd-4040sndp": "img/c_snd-4040sndp.webp", "c_snd-4060snd": "img/c_snd-4060snd.webp", "c_snd-4060sndp": "img/c_snd-4060sndp.webp", "c_snd-4080snd": "img/c_snd-4080snd.webp", "c_snd-4080sndp": "img/c_snd-4080sndp.webp", "meire_hi": "img/meire_hi.webp", "c_churr-preta": "img/c_churr-preta.webp", "c_churr-vermelha": "img/c_churr-vermelha.webp", "c_ff954": "img/c_ff954.webp"};      // nome da imagem -> arquivo na pasta img/
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const seg = (p, a, b) => clamp((p - a) / (b - a));
const ease = t => t * t * (3 - 2 * t);
const lerp = (a, b, t) => a + (b - a) * t;
// Loja do site (consumidor final): preço = tabela JCN + acréscimo definido pela administração (20% de início)
const precoSite = p => { const a = (state.conteudo.loja || {}).acrescimo; if (!(p.preco > 0) || a == null) return p.vit != null ? p.vit : 0;      // visitante: o servidor entrega o preço pronto
  return Math.round(+((Number(p.preco) || 0) * (100 + (a == null ? 20 : Number(a) || 0))).toFixed(4)) / 100; };
const brl = n => (Number(n) || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const dataBR = iso => iso ? new Date(iso.length === 10 ? iso + 'T12:00:00' : iso).toLocaleDateString('pt-BR') : '';
const TRANSP = 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==';

/* =====================================================================
   DADOS INICIAIS (catálogo Linha Colors, 2º semestre de 2025)
   No site final estes registros vivem no banco (ver schema.sql).
   ===================================================================== */
const SPEC_COLORS = {
  'Queimadores': '2 bocas simples e 2 duplas', 'L × A × P': '722,7 × 830 × 880,5 mm', 'Corpo': 'Aço carbono',
  'Grelha': 'Ferro fundido 30×30', 'Pintura': 'Eletrostática', 'Forno interno': '580,7 × 670,8 × 450,5 mm', 'Peso': '57 kg'
};
const COLORS = [
  ['mateus', 'Mateus', 'FG4FSDB-LAC', 'Laca Bege', '#F1E7BE', 'Lar doce lar',
    'A vida no campo é simples. Acordar pela manhã, preparar um café com leite, pão e manteiga. À tardezinha, ver o sol se pondo, aconchegar-se na varanda, uma viola a tocar e uma cesta repleta de biscoitos doces passando de mão em mão.\n\nVida boa!'],
  ['zeze', 'Zezé', 'FG4FSD-AMA', 'Amarelo', '#F9AC22', 'Ele não é apenas um fogão',
    'Quando a chama acende, é como se o tempo voltasse — e junto dele, o cheiro doce que vinha da cozinha da avó, as risadas leves, o barulho de passos apressados esperando o bolo ficar pronto.\n\nFeito de lembranças!'],
  ['helena', 'Helena', 'FG4FSD-LRJ', 'Laranja', '#F36421', 'Cuidar de si e de quem se ama!',
    'Tem o espírito de quem vive de portas abertas. O mesmo brilho de um almoço depois da caminhada no parque, de uma conversa sob o sol, do cheirinho leve de legumes grelhando. Ele celebra o prazer de comer bem, de compartilhar receitas simples e saudáveis com quem faz parte da nossa jornada.\n\nFeito para quem cozinha com alma e vive com energia.'],
  ['dirce', 'Dirce', 'FG4FSD-VER', 'Vermelho', '#ED202A', 'Cozinhar também é se apaixonar',
    'Cada chama desperta aquela sensação única do primeiro amor: intensa, viva, impossível de esquecer. Ele transforma o ato de cozinhar em um gesto de paixão, onde o sabor tem alma e o calor tem sentimento.'],
  ['idalina', 'Idalina', 'FG4FSD-PIK', 'Pink', '#CE289C', 'A vida é uma festa',
    'A casa se enche de alegria com as risadas da criançada, o cheiro doce que vem da cozinha e a mesa coberta de guloseimas. As tias ajudam nos preparos, a mãe assa o bolo…\n\nE onde tem brigadeiro, tem festa!'],
  ['rosa', 'Rosa', 'FG4FSD-ROS', 'Rosa Gold', '#B15F65', 'A diva da cozinha',
    'Tem mãos de fada, um toque moderno e um jeito delicado de encantar pelo sabor e pelas cores. Com ela, a casa está sempre cheia de amigos e familiares, cheia de alegria e de boas histórias à mesa.'],
  ['zilda', 'Zilda', 'FG4FSD-AZU', 'Azul Itatiaia', '#4FC3E8', 'O calor que conforta e faz o tempo desacelerar',
    'Traga de volta a leveza dos dias serenos — o riso da família reunida, o cheirinho de café recém-passado, o pão de queijo que chega junto com uma conversa boa em família.\n\nÉ o tipo de calor que não queima, acolhe. Um refúgio entre o sabor e a lembrança.'],
  ['meire', 'Meire', 'FG4FSD-BRA', 'Branco', '#F4F4F2', 'Ele é puro, essencial e eterno',
    'Ele carrega a elegância do que nunca sai de moda. Um clássico que combina com todos os estilos e histórias. Seu design limpo e atemporal traz leveza, harmonia e a sensação de recomeço a cada nova receita.\n\nSimples, mas cheio de presença, ele é o ponto de equilíbrio entre tradição e modernidade.'],
  ['bige', 'Bige', 'FG4FSB-CHU', 'Chumbo', '#425771', 'O coringa do bom gosto',
    'Ele tem aquela presença que harmoniza qualquer espaço — moderno, versátil e atemporal. É a peça que une tudo na cozinha: transmite segurança, maturidade e um toque de elegância que nunca sai de moda.\n\nCom ele, cada refeição ganha um ar de tranquilidade e sofisticação.'],
  ['carlos', 'Carlos', 'FG4FSD-PRE', 'Preto', '#231F20', 'Ele tem presença',
    'Elegante, intenso e cheio de atitude. Seu fogo traduz confiança, seu silêncio impõe respeito. É para quem cozinha com propósito, aprecia o equilíbrio entre força e sofisticação, entre o clássico e o moderno. Discreto, mas impossível de passar despercebido, ele transforma a cozinha em um palco de estilo e essência.'],
  ['lair', 'Lair', 'FG4FSD-VRD', 'Verde', '#75876F', 'Ele tem alma forte e espírito contemporâneo',
    'É o equilíbrio entre natureza e aço, entre o rústico e o moderno. Feito para quem encontra beleza na autenticidade e força nos detalhes. Na cozinha, impõe presença sem precisar dizer uma palavra.']
];

/* Outras linhas (catálogo geral): [id, categoria, nome curto, título, texto, 3 fatos, fotos, produto de bancada] */
const LINHAS = [
  ['ind5', 'industriais', 'Perfil 5', 'Fogões industriais Perfil 5',
    'Para pequenos estabelecimentos ou residências: aço carbono, grelhas 30×30 em ferro fundido de 6 dedos e pintura eletrostática. De 1 a 8 bocas, em baixa ou alta pressão.',
    [['Bocas', '1, 2, 3, 4, 6 e 8'], ['Grelha 30×30', 'ferro fundido ou aço carbono'], ['Forno', 'vendido à parte']], ['img:l_ind5'], false],
  ['ind7', 'industriais', 'Perfil 7', 'Fogões industriais Perfil 7',
    'Para grandes estabelecimentos, com a mesma construção em aço carbono e grelhas 30×30 de ferro fundido. De 1 a 8 bocas, em baixa ou alta pressão, com fornos em aço carbono.',
    [['Bocas', '1, 2, 3, 4, 6 e 8'], ['Grelha 30×30', 'ferro fundido'], ['Forno', 'vendido à parte']], ['img:l_ind7'], false],
  ['inox', 'industriais', 'Inox', 'Fogões em inox',
    'A linha industrial também sai em aço inox, no corpo e no forno, com bocas simples e duplas.',
    [['Na foto', '6 bocas com forno'], ['L × A × P', '1070 × 860 × 795 mm'], ['Peso', '65 kg']], ['img:l_inox'], false],
  ['alta', 'altapressao', 'Alta pressão', 'Fogões de alta pressão',
    'Retomada rápida para alimentos que precisam manter a temperatura. Modelos 20×20 e 30×30, com seis dedos de apoio, chapas de aço carbono e pintura eletrostática.',
    [['Grelhas', '20×20, 30×30 e 40×40'], ['Bocas', 'de 1 a 8'], ['Na foto', '4 bocas 30×30, FF016']], ['img:l_alta'], false],
  ['camping', 'camping', 'Camping', 'Fogões camping',
    'Fogão de mesa a gás com queimador de alta pressão, para caminhoneiros que precisam de praticidade na estrada e para quem gosta de acampar e cozinhar ao ar livre. Robusto, econômico e fácil de instalar.',
    [['Versões', 'aço carbono, inox, vermelho e azul Itatiaia'], ['Queimador', 'alta pressão'], ['Peso', '1,32 kg']], ['img:c_cmp-vermelho', 'img:c_cmp-azul'], true],
  ['chapa', 'chapeiras', 'Chapeiras', 'Chapeiras',
    'Para bares e lanchonetes prepararem lanches e porções quentes a gás. Estrutura em aço inox escovado, fácil de limpar, e chapa inteiriça de aço carbono SAE 1020, que retém o calor para selar bem a carne.',
    [['Modelos', 'Classic 450, 650, 850, 1050 e 1250'], ['Largura', 'de 45,5 a 125,5 cm'], ['Peso', 'de 16 a 48 kg']], ['img:l_chapa'], true],
  ['sand', 'sanduicheiras', 'Sanduicheiras', 'Sanduicheiras',
    'Para sanduíches quentes a gás. Prensa em aço carbono, que dá mais temperatura e qualidade ao alimento, corpo em aço inox, bandeja coletora de gordura e bordas sem emendas.',
    [['Modelos', '40, 60 e 80 cm, com ou sem prensa'], ['Chapa', 'aço 1/8 × 3,10 mm'], ['Peso', 'de 7 a 15 kg']], ['img:l_sand'], true],
  ['forno', 'fornos', 'Fornos', 'Fornos cavalete',
    'Forno de 115 litros sobre cavalete, em aço carbono com pintura eletrostática. Porta de vidro ou de inox.',
    [['Modelos', 'FF022TV e FF022'], ['L × A × P', '580 × 1190 × 930 mm'], ['Peso', '31 kg']], ['img:l_forno', 'img:l_forno2'], false],
  ['tacho', 'tacho', 'Tacho', 'Tacho fritador a gás',
    'Seis litros para frituras rápidas e uniformes. Queimador de alta pressão em caulim de 120 mm e tacho em aço carbono esmaltado.',
    [['Modelo', 'FRIT-40'], ['A × L × P', '90 × 45 × 50 cm'], ['Peso bruto', '9 kg']], ['img:l_tacho'], false],
  ['disco', 'disco', 'Discos', 'Discos de arado',
    'Para uma culinária mais rústica: preparo uniforme e sabor caseiro para carnes, legumes e receitas feitas no fogo. Aço carbono de 2 mm, com cabos de madeira.',
    [['Tamanhos', '30, 36, 40 e 47 cm'], ['Espessura', '2 mm'], ['Cabos', 'madeira']], ['img:c_dsc-fd003'], true],
  ['picador', 'picadores', 'Picadores', 'Picadores de legumes',
    'Para batatas em palito e legumes e frutas em palitos ou cubos. Lavável, desmontável e com base antiderrapante, lâmina em aço inox e molas de alta resistência.',
    [['Tamanhos', 'pequeno, médio e grande'], ['Corpo', 'alumínio fundido'], ['Facas', 'aço inox, padrão 10 mm']], ['img:l_picador'], true],
  ['engenho', 'engenho', 'Engenhos', 'Engenhos de cana',
    'Extraem caldo de cana para uso doméstico. Moendas em alumínio, engrenagens em ferro fundido e laterais em chapa de aço. O P60, de 3 rolos, produz em média 40 litros por hora.',
    [['Modelos', 'P30, 2 rolos, e P60, 3 rolos'], ['Peso', '5,1 kg e 9 kg'], ['Produção do P60', '40 litros por hora']], ['img:c_eng-p30', 'img:c_eng-p60'], true],
  ['mesa', 'mesas', 'Mesas', 'Mesas de panificação',
    'Tampo em aço inox, que não contamina os alimentos, não retém odores e é fácil de limpar. Estrutura em aço carbono com pintura eletrostática e pés emborrachados.',
    [['Modelos', 'MPI 1360, 1660 e 1860'], ['Versões', 'com ou sem paneleiro'], ['Tampo', 'aço inox 430']], ['img:l_mesa'], false],
  ['lanca', 'lanca', 'Lança-chamas', 'Lança-chamas e mangueiras',
    'O maçarico sapecador serve para sapecar carnes, aquecer ferragens e aplicar manta líquida. A mangueira de alta pressão, com registro de fechamento de gás, é feita para os fogões de alta pressão.',
    [['Lança-chamas', '1 m ou 2 m'], ['Bocal', 'zincado'], ['Mangueira', 'modelo KITAP']], ['img:l_lanca', 'img:l_mangueira'], true],
  ['banqueta', 'banquetas', 'Banquetas', 'Banquetas',
    'Banqueta alta com encosto, para bancadas, bares e áreas gourmet, e banqueta baixa com assento em napa, para pé de balcão. Pintura eletrostática e pés emborrachados, em preto ou branco.',
    [['Alta', '95 cm de altura, 4,2 kg'], ['Baixa', '45 cm de altura'], ['Cores', 'preto e branco']], ['img:c_bqa-pt', 'img:c_bqb-pt'], false],
  ['cabideiro', 'cabideiros', 'Cabideiros', 'Cabideiros',
    'Em aço carbono, para pendurar roupas, bolsas e acessórios em halls, quartos ou escritórios.',
    [['Altura', '1,5 m'], ['Largura', '23 cm'], ['Cores', 'branco e preto']], ['img:c_cab-br', 'img:c_cab-pt'], false]
];
const LINHAS_ANTES_2026 = {"engenho": "O P60 extrai caldo de cana para uso doméstico. Moendas em alumínio, engrenagens em ferro fundido e laterais em chapa de aço.", "disco": "Para uma culinária mais rústica: preparo uniforme e sabor caseiro para carnes, legumes e receitas feitas no fogo. Aço carbono de 2 mm, com cabos de madeira.", "banqueta": "Encosto e estrutura com pintura eletrostática, assento espumado e pés emborrachados."};   // textos da versão anterior: só são trocados se ninguém os editou
const FATOS_ANTES_TABELA = {   // destaques da versão anterior: só são trocados se ninguém os editou
  ind5: [['Na foto', '3 bocas com forno, FF102'], ['L × A × P', '1070 × 860 × 465 mm'], ['Peso', '41 kg']],
  ind7: [['Na foto', '4 bocas com forno, FF110TV'], ['L × A × P', '785 × 860 × 830 mm'], ['Peso', '54 kg']],
  alta: [['Na foto', '4 bocas, FF016'], ['L × A × P', '730 × 860 × 465 mm'], ['Peso', '24,5 kg']]
};
const linhasPadrao = () => LINHAS.map(([id, cat, curto, titulo, texto, fatos, fotos, bancada]) => ({ id, cat, curto, titulo, texto, fatos, fotos, bancada, ativo: true }));
function defaults() {
  // Tabela única (JCN, julho de 2026): um preço por produto. Zero significa "a definir".
  const produtos = COLORS.map(([id, nome, codigo, cor, hex, slogan, historia]) => ({
    id, cat: 'colors', nome, codigo, cor, hex, slogan, historia, specs: Object.entries(SPEC_COLORS),
    preco: PRECO_COLORS[id] || 0, grupo: '', grelha: '', sub: '', fornos: [], mostrar_preco: false, ativo: true, fotos: ['img:' + id]
  }));
  // demais itens (catalogo.js). Fogão com as duas grelhas = dois produtos com o mesmo grupo.
  // "fornos" = fornos avulsos que servem naquele fogão: a escolha é opcional e o forno entra no pedido como item à parte.
  const outros = CAT26.map(([id, cat, nome, codigo, cor, hex, txt, specs, foto, preco, grupo, grelha, sub, fk]) => ({
    id, cat, nome, codigo, cor, hex, slogan: '', historia: txt >= 0 ? CAT26_TEXTOS[txt] : '', specs: specs.map(x => x.slice()),
    preco, grupo, grelha, sub, fornos: fk ? FORNOS_POR[fk].slice() : [], mostrar_preco: false, ativo: true, fotos: foto ? ['img:c_' + foto] : []
  }));
  return {
    conteudo: {
      heroTitulo: 'Onze fogões com nome de gente.',
      heroTexto: 'A Linha Colors resgata a tradição e conecta gerações: aço carbono, grelhas de ferro fundido e forno de 100 litros, em onze cores com história.',
      txtG: 'Entre mármore, marcenaria e luz cênica, o Carlos entra de preto. Discreto, mas impossível de passar despercebido: transforma a cozinha em um palco de estilo e essência.',
      txtR: 'A mesma estrutura, outro clima. A Meire chega com café recém-passado e pão de queijo. É o tipo de calor que não queima, acolhe.',
      galeria: ['img:close_carlos', 'img:close_rosa', 'img:close_helena', 'img:cover'],
      linhas: linhasPadrao(), versaoLinhas: 3,
      pix: { chave: '', favorecido: '', banco: '' }
    },
    catalogo: { versao: 4, categorias: CATEGORIAS.map(([id, nome]) => ({ id, nome, ativa: true })), produtos: produtos.concat(outros) },
    usuarios: [], pedidos: [],
    arquivos: {}
  };
}

let state = null;                         // montado em dados.js a partir do banco
const caps = { dl: null };
function atualizarLinhas() {
  const c = state.conteudo, v = c.versaoLinhas || 1; if (v >= 3) return;
  const novas = linhasPadrao(), igual = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  novas.forEach(n => {
    const i = c.linhas.findIndex(l => l.id === n.id);
    if (i >= 0) {
      const l = c.linhas[i];
      if (v < 2 && LINHAS_ANTES_2026[n.id] && l.texto === LINHAS_ANTES_2026[n.id]) c.linhas[i] = { ...n, ativo: l.ativo };
      else if (FATOS_ANTES_TABELA[n.id] && igual(l.fatos, FATOS_ANTES_TABELA[n.id])) c.linhas[i] = { ...l, fatos: n.fatos };
      if (n.id === 'alta' && c.linhas[i].cat === 'industriais') c.linhas[i].cat = 'altapressao';
      return;
    }
    if (n.id === 'camping') { const k = c.linhas.findIndex(l => l.id === 'alta'); return c.linhas.splice(k >= 0 ? k + 1 : c.linhas.length, 0, n); }
    if (n.id === 'cabideiro') c.linhas.push(n);
  });
  c.versaoLinhas = 3;
}
function redesenhar() {
  const a = document.activeElement;                                   // não tira o campo de quem está digitando
  if (!$('#site').hidden) {
    renderSite();
    if (ui.drawer && !(a && a.matches && a.matches('input:not([type=checkbox]):not([type=radio]):not([type=file]),textarea,select') && a.closest('#overlay')) && typeof renderDrawer === 'function') renderDrawer();
    return;
  }
  if (a && a.matches && a.matches('input:not([type=checkbox]):not([type=file]),textarea,select') && a.closest('#app,#overlay')) return;
  if (typeof refresh === 'function') refresh();
}
function paraB64(blob) { return new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(String(r.result).split(',')[1]); r.onerror = no; r.readAsDataURL(blob); }); }
function reduzirImagem(file, ladoMax = 1000, limite = Files.LIM) {
  return new Promise((ok, no) => {
    const img = new Image(), url = URL.createObjectURL(file);
    img.onload = () => {
      let q = .84, lado = ladoMax;
      const tentar = () => {
        const k = Math.min(1, lado / Math.max(img.width, img.height));
        const c = document.createElement('canvas'); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
        const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(img, 0, 0, c.width, c.height);
        c.toBlob(b => { if (b && b.size > limite && lado > 420) { lado -= 160; q -= .06; tentar(); } else { URL.revokeObjectURL(url); b ? ok(b) : no(new Error('imagem')); } }, 'image/jpeg', q);
      };
      tentar();
    };
    img.onerror = () => { URL.revokeObjectURL(url); no(new Error('Não foi possível ler a imagem.')); };
    img.src = url;
  });
}
function src(ref) {
  if (!ref) return TRANSP;
  if (ref.startsWith('img:')) return IMG[ref.slice(4)] || TRANSP;
  if (ref.startsWith('pub:')) return SB.publico(ref.slice(4));
  if (ref.startsWith('file:')) return Files.urlSync(ref.slice(5));
  return TRANSP;
}
let toastT;
function toast(msg) {
  let t = $('.toast'); if (!t) { t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
  t.textContent = msg; t.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => { t.hidden = true; }, 3800);
}

/* =====================================================================
   CENAS EM TRAÇO (elevações) — desenhadas por código, animadas no scroll
   viewBox 1600×900, piso em y=800, fogão em x 650–950
   ===================================================================== */
const el = (tag, attrs, d = 0, cls = 'ln') => `<${tag} class="${cls}" pathLength="1" style="--d:${d.toFixed(3)}" ${attrs}/>`;
const L = (x1, y1, x2, y2, d, c) => el('line', `x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"`, d, c);
const R = (x, y, w, h, d, c, rx = 0) => el('rect', `x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}"`, d, c);
const C = (cx, cy, r, d, c) => el('circle', `cx="${cx}" cy="${cy}" r="${r}"`, d, c);
const P = (dd, d, c) => el('path', `d="${dd}"`, d, c);
const F = (x, y, w, h, d, o = .06) => `<rect class="fl" style="--d:${d};--o:${o}" x="${x}" y="${y}" width="${w}" height="${h}"/>`;

function cenaGourmet() {
  let b = '', m = '', f = '';
  /* fundo: marcenaria alta com fornos embutidos e adega */
  b += F(100, 40, 460, 760, .04, .05) + R(100, 40, 460, 760, .02, 'ln bold') + L(100, 780, 560, 780, .1, 'ln thin');
  b += L(250, 40, 250, 780, .08) + L(400, 40, 400, 780, .1) + L(175, 40, 175, 780, .14, 'ln thin') + L(168, 380, 168, 450, .18) + L(182, 380, 182, 450, .18);
  [300, 430].forEach((y, i) => { b += R(262, y, 126, 112, .16 + i * .03, 'ln', 4) + R(276, y + 34, 98, 62, .2 + i * .03, 'ln thin', 3) + L(276, y + 18, 374, y + 18, .22 + i * .03, 'ln bold'); });
  b += L(250, 160, 400, 160, .18, 'ln thin') + L(250, 280, 400, 280, .18, 'ln thin') + L(250, 560, 400, 560, .22, 'ln thin') + L(250, 670, 400, 670, .24, 'ln thin') + L(300, 615, 350, 615, .28) + L(300, 725, 350, 725, .3);
  b += R(414, 100, 132, 620, .18, 'ln', 3);
  for (let k = 0; k < 9; k++) { const y = 160 + k * 62; b += L(414, y, 546, y, .22 + k * .015, 'ln thin'); for (let j = 0; j < 4; j++) b += C(434 + j * 31, y - 13, 10, .26 + k * .015 + j * .006, 'ln thin'); }
  /* coifa e painel de mármore atrás do fogão */
  b += P('M740 0 V150 M860 0 V150', .2) + P('M690 150 H910 L940 196 H660 Z', .24, 'ln bold') + L(672, 208, 928, 208, .3, 'ln thin');
  b += F(560, 230, 560, 248, .22, .045) + R(560, 230, 560, 248, .22);
  b += P('M560 300 C640 280 700 350 790 330 S930 250 1010 300 S1080 270 1120 285', .3, 'ln thin') + P('M600 478 C640 420 720 430 760 380 S860 330 900 230', .34, 'ln thin')
    + P('M820 478 C850 440 930 450 980 400 S1060 380 1120 340', .38, 'ln thin') + P('M690 230 C700 262 742 268 760 312', .4, 'ln thin') + P('M560 400 C590 392 610 420 650 410', .42, 'ln thin');
  /* prateleiras iluminadas */
  [250, 345].forEach((y, i) => { b += R(1150, y, 400, 8, .32 + i * .04) + L(1162, y + 15, 1538, y + 15, .56, 'ln thin'); });
  b += P('M1180 250 v-46 h10 v-14 h8 v14 h10 v46', .42) + P('M1224 250 v-60 h8 v-16 h8 v16 h8 v60', .44) + P('M1300 222 a36 28 0 0 0 72 0 Z', .46) + R(1420, 226, 96, 24, .48, 'ln thin') + R(1432, 204, 78, 22, .5, 'ln thin');
  b += P('M1178 345 h60 M1184 337 h48 M1190 329 h36', .48) + P('M1290 345 v-34 a16 16 0 0 1 32 0 v34', .5) + P('M1400 345 l8 -30 h34 l8 30', .52) + P('M1425 315 C1410 290 1400 286 1392 268 M1425 315 C1428 286 1440 280 1446 262 M1425 315 C1444 300 1458 300 1466 286', .56, 'ln thin');
  /* bancadas ao lado do fogão */
  m += F(556, 478, 88, 16, .3, .14) + R(556, 478, 88, 16, .3, 'ln bold') + R(562, 494, 76, 286, .32) + L(562, 590, 638, 590, .36, 'ln thin') + L(562, 686, 638, 686, .38, 'ln thin');
  m += F(956, 478, 170, 16, .3, .14) + R(956, 478, 170, 16, .32, 'ln bold') + R(962, 494, 160, 286, .34) + L(1042, 494, 1042, 780, .38, 'ln thin') + L(962, 570, 1122, 570, .4, 'ln thin');
  m += P('M1062 478 V420 C1062 388 1102 388 1102 420 V434', .44, 'ln bold') + L(1050, 478, 1076, 478, .44);
  /* ilha em mármore com acabamento em cascata, banquetas e pendentes */
  f += `<rect x="1120" y="470" width="540" height="330" style="fill:var(--paper);opacity:clamp(0,calc((var(--draw,0) - .38) * 3),1)"/>`;
  f += F(1120, 470, 540, 330, .4, .06) + R(1120, 470, 540, 22, .4, 'ln bold') + R(1120, 470, 22, 330, .42, 'ln bold') + L(1142, 780, 1660, 780, .46, 'ln thin');
  f += P('M1142 560 C1220 540 1260 620 1340 600 S1480 520 1660 560', .5, 'ln thin') + P('M1200 800 C1230 740 1300 730 1330 680 S1420 640 1450 492', .54, 'ln thin') + P('M1500 800 C1520 760 1580 740 1660 700', .56, 'ln thin') + P('M1142 700 C1170 690 1180 720 1210 716', .58, 'ln thin');
  const banqueta = (x, d) => R(x, 612, 84, 10, d, 'ln bold solid', 5) + P(`M${x + 8} 612 V566 H${x + 76} V612`, d + .02, 'ln solid') + L(x + 10, 622, x + 2, 800, d + .04) + L(x + 74, 622, x + 82, 800, d + .04) + L(x + 6, 724, x + 78, 724, d + .06, 'ln thin');
  f += banqueta(1230, .56) + banqueta(1410, .6);
  [[1250, 230], [1390, 180], [1530, 250]].forEach(([x, y], i) => {
    f += `<polygon class="cone" points="${x - 34},${y + 40} ${x + 34},${y + 40} ${x + 130},470 ${x - 130},470"/>` + L(x, 0, x, y, .5 + i * .04) + P(`M${x - 34} ${y + 40} a34 40 0 0 1 68 0 Z`, .56 + i * .04, 'ln bold solid');
  });
  return `<g class="back">${b}</g><g class="mid">${m}</g><g class="front">${f}</g>`;
}

function cenaResidencial() {
  let b = '', m = '', f = '';
  /* armário alto, janela com cortinas (como na capa do catálogo) */
  b += R(60, 90, 150, 250, .04, 'ln bold') + L(135, 90, 135, 340, .1, 'ln thin') + C(125, 300, 4, .14) + C(145, 300, 4, .14);
  b += L(232, 104, 592, 104, .06, 'ln bold') + C(226, 104, 6, .1) + C(598, 104, 6, .1);
  b += R(272, 130, 280, 290, .08, 'ln bold') + L(412, 130, 412, 420, .14) + L(272, 275, 552, 275, .16) + R(258, 420, 308, 10, .18);
  b += P('M250 104 C262 200 240 300 258 440 H304 C292 330 314 220 302 104 Z', .2, 'ln solid') + P('M268 110 C276 220 262 320 274 436', .26, 'ln thin') + P('M286 110 C296 220 280 330 290 438', .28, 'ln thin');
  b += P('M574 104 C562 200 584 300 566 440 H520 C532 330 510 220 522 104 Z', .22, 'ln solid') + P('M556 110 C548 220 562 320 550 436', .28, 'ln thin') + P('M538 110 C528 220 544 330 534 438', .3, 'ln thin');
  /* azulejos, relógio e prateleira com potes */
  for (let x = 620; x <= 1180; x += 40) b += L(x, 238, x, 478, .2 + (x - 620) / 3000, 'ln thin');
  for (let y = 238; y <= 478; y += 40) b += L(620, y, 1180, y, .24 + (y - 238) / 2000, 'ln thin');
  b += C(1000, 338, 6, .5) + P('M1000 324 q6 7 0 14 q-6 -7 0 -14 M1000 352 q6 -7 0 -14 M986 338 q7 -6 14 0 q-7 6 -14 0 M1014 338 q-7 -6 -14 0', .52, 'ln thin');
  b += C(720, 160, 36, .3, 'ln bold solid') + L(720, 160, 720, 136, .38) + L(720, 160, 738, 170, .38) + C(720, 160, 2.5, .4);
  b += R(1010, 196, 300, 8, .3) + P('M1034 204 v26 l26 -26', .34, 'ln thin') + P('M1286 204 v26 l-26 -26', .34, 'ln thin');
  [[1030, 44, 60], [1084, 40, 46], [1134, 44, 70], [1190, 36, 40], [1236, 36, 40]].forEach(([x, w, h], i) => { b += R(x, 196 - h, w, h, .38 + i * .02, 'ln', 4) + R(x + 4, 188 - h, w - 8, 8, .4 + i * .02, 'ln thin', 2); });
  /* bancadas e armários baixos */
  m += F(76, 478, 568, 12, .3, .14) + R(76, 478, 568, 12, .3, 'ln bold') + R(84, 490, 556, 290, .32);
  for (let i = 1; i < 5; i++) { const x = 84 + i * 111.2; m += L(x, 490, x, 780, .36 + i * .01, 'ln thin') + C(x - 16, 522, 4, .4); }
  m += C(624, 522, 4, .42) + P('M412 478 V440 C412 418 444 418 444 438', .42, 'ln bold');
  m += P('M120 478 l6 -34 h44 l6 34 Z', .44, 'ln solid') + P('M148 444 C130 410 120 400 110 380 M148 444 C150 400 160 390 170 366 M148 444 C170 420 186 416 196 400', .48);
  m += F(956, 478, 240, 12, .32, .14) + R(956, 478, 240, 12, .32, 'ln bold') + R(964, 490, 224, 290, .34) + L(1076, 490, 1076, 780, .38, 'ln thin') + C(1062, 522, 4, .42) + C(1090, 522, 4, .42);
  /* café passado e pão de queijo */
  m += P('M1002 478 l-6 -38 h44 l-6 38 Z', .5, 'ln solid') + P('M992 414 h56 l-12 26 h-32 Z', .52, 'ln solid') + P('M1040 448 q16 4 6 22', .54, 'ln thin');
  m += L(1096, 478, 1176, 478, .54, 'ln bold') + P('M1104 478 a10 9 0 0 1 20 0 M1124 478 a10 9 0 0 1 20 0 M1144 478 a10 9 0 0 1 20 0 M1114 469 a10 9 0 0 1 20 0 M1134 469 a10 9 0 0 1 20 0', .58);
  /* mesa redonda de pé central, cadeiras e pendente */
  f += `<polygon class="cone" points="1345,310 1465,310 1600,556 1210,556"/>` + L(1405, 0, 1405, 252, .5) + P('M1345 310 C1345 250 1465 250 1465 310 Z', .56, 'ln bold solid');
  f += R(1240, 556, 330, 14, .5, 'ln bold solid', 7) + P('M1396 570 V720 C1396 760 1330 770 1310 800 M1414 570 V720 C1414 760 1480 770 1500 800 M1405 724 V800', .56);
  f += P('M1353 530 a52 26 0 0 0 104 0 Z', .6, 'ln solid') + C(1385, 520, 12, .64) + C(1410, 516, 13, .66) + C(1433, 522, 11, .68);
  const cadeira = (x, s, d) => P(`M${x} 800 L${x + 4 * s} 640 L${x - 8 * s} 428`, d, 'ln bold') + R(Math.min(x, x + 92 * s), 634, 92, 10, d + .02, 'ln bold solid', 4) + L(x + 88 * s, 644, x + 92 * s, 800, d + .04, 'ln bold') + L(x + 3 * s, 730, x + 90 * s, 730, d + .06, 'ln thin')
    + P(`M${x - 4 * s} 500 h${14 * s} M${x - 6 * s} 464 h${14 * s}`, d + .06);
  f += cadeira(1196, 1, .6) + cadeira(1612, -1, .64);
  return `<g class="back">${b}</g><g class="mid">${m}</g><g class="front">${f}</g>`;
}
function cenaSobreFogao() {
  /* chaleira e panela sobre as grelhas (só na cozinha residencial) */
  let k = '';
  k += P('M700 492 C690 470 700 446 725 446 C750 446 760 470 750 492 Z', .6, 'ln bold solid') + P('M751 474 l22 -14', .64, 'ln bold') + P('M708 450 C708 424 742 424 742 450', .66) + C(725, 442, 4, .66, 'ln solid');
  k += `<g class="steam">` + P('M780 452 c-8 -14 8 -22 0 -36 M794 446 c-8 -14 8 -22 0 -36', .7, 'ln thin') + `</g>`;
  k += R(845, 462, 70, 30, .62, 'ln bold solid', 3) + L(838, 462, 922, 462, .64, 'ln bold') + P('M872 462 v-8 h16 v8', .66) + L(838, 474, 828, 474, .66) + L(922, 474, 932, 474, .66);
  return k;
}

const DETALHES = [
  ['Grelhas de ferro fundido', 'Quatro grelhas de 30 × 30 em ferro fundido, uma por boca.'],
  ['Bocas simples e duplas', 'Dois queimadores simples e dois duplos.'],
  ['Painel e manípulos', 'Sete manípulos alinhados no painel frontal, na cor do fogão.'],
  ['Estrutura em aço carbono', 'Corpo em aço carbono de alta resistência com pintura eletrostática.'],
  ['Forno de 100 litros', 'Forno embutido, com 580,7 × 670,8 × 450,5 mm por dentro.'],
  ['Pés emborrachados', 'Nas quatro colunas, como em toda a linha.']
];
const OFFS = [-215, -135, -88, -40, 0];
const LBL_Y = [293, 352, 405, 476, 627, 781];

function montarPalco() {
  $('#sceneG').innerHTML = cenaGourmet();
  $('#sceneR').innerHTML = cenaResidencial();
  $('#onStove').innerHTML = cenaSobreFogao();
  $('#stZ').setAttribute('href', IMG.zilda_hi);
  $('#stC').setAttribute('href', IMG.carlos_hi);
  $('#stM').setAttribute('href', IMG.meire_hi);
  $$('#slices image').forEach(i => i.setAttribute('href', IMG.meire_hi));       // vista explodida: Meire
  $('#cu1').src = IMG.close_rosa; $('#cu2').src = IMG.close_helena; $('#cu3').src = IMG.close_carlos;
  // chamas: duas bocas visíveis de frente
  const chama = (x) => `<path class="flame" d="M${x} 522 c-5 -7 -4 -16 0 -24 c4 8 5 17 0 24Z" fill="#3F7FE0"/><path class="flame" d="M${x} 522 c-2 -4 -2 -8 0 -12 c2 4 2 8 0 12Z" fill="#CFE6FF"/>`;
  let fl = ''; [725, 875].forEach(cx => { for (let i = -4; i <= 4; i++) fl += chama(cx + i * 7.5); });
  $('#flames').innerHTML = fl;
  // rótulos da vista explodida (dentro do grupo do fogão para acompanhar a escala)
  const labels = $('#labels');
  labels.innerHTML = DETALHES.map((d, i) => `<g data-l="${i}"><path class="lead" d="M958 ${LBL_Y[i]} H992"/><circle cx="958" cy="${LBL_Y[i]}" r="3" fill="var(--navy)"/><text class="lbl" x="1000" y="${LBL_Y[i] + 6}">${esc(d[0])}</text></g>`).join('');
  $('#details').innerHTML = DETALHES.map((d, i) => `<li data-i="${i}">${esc(d[0])}<span>${esc(d[1])}</span></li>`).join('');
  // faixas
  const cs = COLORS;
  $('#stripes').innerHTML = cs.map(c => `<button class="stripe" style="background:${c[4]}" ${c[0] === 'meire' || c[0] === 'mateus' ? 'data-light' : ''} data-act="ver-modelo" data-id="${c[0]}" aria-label="Ver ${esc(c[1])}, ${esc(c[3])}"></button>`).join('');
  $('#stripeNames').innerHTML = cs.map(c => `<button data-act="ver-modelo" data-id="${c[0]}" tabindex="-1" style="--tc:${lum(c[4]) > 150 ? '#231F20' : '#F6F5F0'}">${esc(c[1])}</button>`).join('');
}

/* ---- motor de scroll: uma variável p (0–1) controla tudo ---- */
const pal = {};
function prepararScroll() {
  pal.stage = $('.stage'); pal.pin = $('#pin'); pal.stripes = $$('.stripe'); pal.g = $('#sceneG'); pal.r = $('#sceneR'); pal.on = $('#onStove');
  pal.stove = $('#stove'); pal.stZ = $('#stZ'); pal.stC = $('#stC'); pal.stM = $('#stM'); pal.slices = $('#slices'); pal.sl = $$('#slices .slice'); pal.flames = $('#flames');
  pal.dims = $('#dims'); pal.dimH = $('#dimH'); pal.labels = $('#labels'); pal.lb = $$('#labels g'); pal.det = $$('#details li');
  pal.pG = $('#plateG'); pal.pR = $('#plateR'); pal.pX = $('#plateX');
  pal.lines = $('#linhas'); pal.belt = $('#belt'); pal.ticks = $('#lticks');
  let raf = 0;
  const pedir = () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; quadro(); }); };
  addEventListener('scroll', pedir, { passive: true }); addEventListener('resize', pedir);
  quadro();
}
function progresso() {
  const r = pal.stage.getBoundingClientRect(); const total = r.height - innerHeight;
  return total > 0 ? clamp(-r.top / total) : 0;
}
function par(g, t, k) { const [b, m, f] = g.children; if (!b) return; b.style.transform = `translateX(${(-14 * t * k).toFixed(2)}px)`; m.style.transform = `translateX(${(4 * t * k).toFixed(2)}px)`; f.style.transform = `translateX(${(34 * t * k).toFixed(2)}px)`; }
function quadro() {
  if ($('#site').hidden) return;
  quadroLinhas();
  const p = progresso(), S = pal.pin.style;
  const vh = pal.pin.clientHeight, vw = pal.pin.clientWidth;
  const un = Math.min(vh / 900, vw / 680);                                              // 1 unidade do SVG em px; em telas estreitas a cena encolhe para mostrar mais cozinha
  S.setProperty('--svgh', (un * 900).toFixed(1) + 'px');
  // hero
  S.setProperty('--heroText', (1 - seg(p, .015, .075)).toFixed(3));
  const h = seg(p, .045, .15);
  pal.stripes.forEach((s, i) => { s.style.transform = `scaleY(${(1 - ease(clamp(h * 1.5 - i / 10 * .5))).toFixed(3)})`; });
  $('#stripeNames').style.visibility = p > .08 ? 'hidden' : 'visible';
  // escala do fogão: maior no hero, natural nas cozinhas, um pouco maior na vista explodida
  const cabe = (vw * .82) / (300 * un);
  const kx = 1, sHero = Math.min(1.5, cabe), sExp = Math.min(1.2, cabe);
  const e = ease(seg(p, .8, .88));
  let s = lerp(sHero, 1, ease(seg(p, .07, .2))); s = lerp(s, sExp, e);
  const meio = vw / un / 2;                                                            // metade da largura visível, em unidades
  const xo = vw >= 900 ? clamp(Math.min(270, meio - 150 * sHero - 30), 0, 270) * (1 - ease(seg(p, .06, .2))) : 0;
  pal.stove.setAttribute('transform', `translate(${(800 + xo).toFixed(1)} ${800 - 28 * e}) scale(${s.toFixed(4)}) translate(-800 -800)`);
  // cozinha gourmet
  const dG = seg(p, .15, .34), oG = p < .13 ? 0 : 1 - seg(p, .41, .46);
  pal.g.style.setProperty('--draw', dG.toFixed(3)); pal.g.style.setProperty('--op', oG.toFixed(3)); pal.g.style.display = oG ? '' : 'none';
  par(pal.g, seg(p, .15, .46) - .5, 1);
  // ordem: Zilda (azul) na abertura, Carlos (preto) na cozinha gourmet, Meire (branco) na cozinha de casa e na vista explodida
  const m = ease(seg(p, .47, .53)), c = ease(seg(p, .14, .2)) * (m >= .999 ? 0 : 1);
  pal.stC.setAttribute('opacity', c.toFixed(3));
  // cozinha residencial
  const dR = seg(p, .48, .66), oR = p < .46 ? 0 : 1 - seg(p, .71, .76);
  pal.r.style.setProperty('--draw', dR.toFixed(3)); pal.r.style.setProperty('--op', oR.toFixed(3)); pal.r.style.display = oR ? '' : 'none';
  pal.on.style.setProperty('--draw', dR.toFixed(3)); pal.on.style.setProperty('--op', oR.toFixed(3)); pal.on.style.display = oR ? '' : 'none';
  par(pal.r, seg(p, .48, .76) - .5, 1);
  // vista explodida
  S.setProperty('--grid', (seg(p, .74, .8) * .9).toFixed(3));
  pal.dims.setAttribute('opacity', seg(p, .755, .795).toFixed(3));
  pal.dimH.setAttribute('opacity', (1 - seg(p, .8, .83)).toFixed(3));
  const aberto = e > .001;
  pal.slices.setAttribute('visibility', aberto ? 'visible' : 'hidden');
  pal.stZ.setAttribute('visibility', aberto || c >= .999 || m >= .999 ? 'hidden' : 'visible');
  pal.stM.setAttribute('opacity', m.toFixed(3)); pal.stM.setAttribute('visibility', aberto || m < .001 ? 'hidden' : 'visible');
  const ativo = p > .815 ? Math.min(5, Math.floor(seg(p, .815, .995) * 6)) : -1;
  const fatiaDe = [0, -1, 1, 2, 3, 4][ativo] ?? -2;   // "Bocas" (1) não é uma fatia: são as chamas
  pal.sl.forEach((g, i) => {
    g.setAttribute('transform', `translate(0 ${(OFFS[i] * e * kx).toFixed(2)})`);
    g.style.opacity = (ativo < 0 || fatiaDe === i || (ativo === 1 && i < 2) || (ativo === 3 && i >= 1)) ? 1 : .4;
  });
  pal.flames.setAttribute('transform', `translate(0 ${(OFFS[1] * e * kx).toFixed(2)})`);
  pal.flames.setAttribute('opacity', ativo === 1 ? 1 : 0);
  pal.labels.setAttribute('opacity', seg(p, .86, .9).toFixed(3));
  pal.lb.forEach((g, i) => g.setAttribute('opacity', i === ativo ? 1 : .4));
  pal.det.forEach((li, i) => li.classList.toggle('on', i === ativo));
  S.setProperty('--cu', seg(p, .81, .87).toFixed(3)); S.setProperty('--par', seg(p, .78, 1).toFixed(3));
  // carimbos
  pal.pG.classList.toggle('on', p > .2 && p < .42);
  pal.pR.classList.toggle('on', p > .53 && p < .72);
  pal.pX.classList.toggle('on', p > .8);
}

/* =====================================================================
   SITE PÚBLICO (lê tudo do estado: o que o admin edita aparece aqui)
   ===================================================================== */
const ui = { modelo: 'zilda', drawer: null, view: null, portal: 'vendas', erro: '', carrinho: null, checkout: null, acesso: null, catLoja: '', sacola: null, compra: null, catSite: 'colors', buscaSite: '' };
const cat = id => state.catalogo.categorias.find(c => c.id === id);
const prod = id => state.catalogo.produtos.find(p => p.id === id);
const colors = () => state.catalogo.produtos.filter(p => p.cat === 'colors' && p.ativo);
const lum = hex => { const n = parseInt(String(hex || '#888').replace('#', ''), 16); return ((n >> 16) * 299 + (n >> 8 & 255) * 587 + (n & 255) * 114) / 1000; };
const fundoDe = hex => lum(hex) > 232 ? '#D3D2D2' : lum(hex) < 48 ? '#8E8C86' : hex;   // branco e preto precisam de um fundo que deixe o fogão aparecer
const claro = hex => { const n = parseInt(String(hex || '#888').replace('#', ''), 16); const r = n >> 16, g = n >> 8 & 255, b = n & 255; return (r * 299 + g * 587 + b * 114) / 1000 > 232; };

function renderSite() {
  const c = state.conteudo;
  $('#heroTitle').textContent = c.heroTitulo; $('#heroText').textContent = c.heroTexto;
  $('#txtG').textContent = c.txtG; $('#txtR').textContent = c.txtR;
  $('#gallery').innerHTML = c.galeria.map(r => `<figure class="${r === 'img:cover' ? 'wide' : ''}"><img loading="lazy" src="${src(r)}" alt="${r === 'img:cover' ? 'Família tomando café na cozinha, com um fogão Colors ao fundo' : 'Detalhe das grelhas e dos queimadores'}"></figure>`).join('');
  renderLinhas();
  if (typeof renderVitrine === 'function') renderVitrine();            // loja do consumidor final, depois de tudo
}

/* ---- outras linhas: uma "esteira" de painéis que anda com o scroll ---- */
const linhasAtivas = () => state.conteudo.linhas.filter(l => l.ativo && (cat(l.cat) || { ativa: true }).ativa);
function renderLinhas() {
  const ls = linhasAtivas(), sec = $('#linhas');
  sec.hidden = !ls.length; if (!ls.length) return;
  sec.style.height = ((ls.length - 1) * 90 + 100) + 'vh';
  $('#belt').innerHTML = ls.map((l, i) => `<article class="lp${l.bancada ? ' bench' : ''}${l.fotos.length > 1 ? ' duo' : ''}" aria-label="${esc(l.titulo)}">
    ${l.bancada ? '<div class="lp-bench"></div>' : ''}
    <div class="lp-prod">${l.fotos.slice(0, 2).map(r => `<img ${i ? 'loading="lazy"' : ''} src="${src(r)}" alt="${esc(l.titulo)}">`).join('')}</div>
    <div class="lp-text"><h3>${esc(l.titulo)}</h3><p>${esc(l.texto)}</p>
      <dl class="lp-facts">${l.fatos.filter(f => f[0] || f[1]).map(f => `<div><dt>${esc(f[0])}</dt><dd>${esc(f[1])}</dd></div>`).join('')}</dl></div>
  </article>`).join('');
  $('#lindex').innerHTML = ls.map((l, i) => `<button data-act="linha" data-i="${i}">${esc(l.curto || l.titulo)}</button>`).join('');
  pal.lp = $$('#belt .lp'); pal.li = $$('#lindex button'); pal.lAtual = -1;
  if (pal.stage) quadro();
}
function quadroLinhas() {
  const sec = pal.lines; if (!sec || sec.hidden || !pal.lp || !pal.lp.length) return;
  const r = sec.getBoundingClientRect(); if (r.bottom < -50 || r.top > innerHeight + 50) return;
  const total = r.height - innerHeight, q = total > 0 ? clamp(-r.top / total) : 0, N = pal.lp.length;
  const pos = q * (N - 1), i = Math.min(N - 1, Math.floor(pos)), c = i + ease(seg(pos - i, .3, 1));   // cada painel fica parado um trecho antes de andar
  const w = pal.belt.clientWidth;
  pal.belt.style.transform = `translate3d(${(-c * w).toFixed(1)}px,0,0)`;
  pal.ticks.style.backgroundPositionX = (-c * w).toFixed(1) + 'px';
  pal.lp.forEach((p, k) => { const d = k - c, perto = Math.abs(d) < 1.15; p.style.visibility = perto ? '' : 'hidden'; if (perto) p.style.setProperty('--d', d.toFixed(3)); });
  const a = Math.round(c);
  if (a !== pal.lAtual) {
    pal.lAtual = a; pal.li.forEach((b, k) => b.setAttribute('aria-current', k === a));
    $('#lcount').textContent = (a + 1) + ' de ' + N;
    const b = pal.li[a], nav = b.parentNode; nav.scrollLeft = b.offsetLeft - (nav.clientWidth - b.offsetWidth) / 2;
  }
}
function irParaLinha(i) {
  const sec = pal.lines, N = pal.lp.length; if (N < 2) return sec.scrollIntoView();
  scrollTo({ top: sec.offsetTop + (sec.offsetHeight - innerHeight) * Math.min(1, (i + .08) / (N - 1)), behavior: 'auto' });
}
// faixa colorida da abertura: leva à loja e abre a ficha daquele fogão
function irParaModelo(id) {
  const p = prod(id) || state.catalogo.produtos.find(x => x.leg === id), loja = $('#loja');
  if (loja && !loja.hidden) {
    loja.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
    if (p && p.ativo && typeof naVitrine === 'function' && naVitrine().some(x => x.id === p.id)) { ui.drawer = { tipo: 'ficha', ids: [p.id], ctx: 'site', pub: true, sel: null, forno: '', qtd: 1 }; renderDrawer(); }
  } else $('#galeria').scrollIntoView();
}

/* ---------- Cliente do Supabase (login, banco e arquivos), sem biblioteca externa ----------
   Fala direto com as três portas do projeto: /auth/v1 (login), /rest/v1 (banco) e /storage/v1 (arquivos).
   A chave usada aqui é a pública (publishable): ela só identifica o projeto. Quem decide o que cada pessoa
   lê ou grava são as regras do banco (RLS), no servidor. */
const SB = (() => {
  const U = String(CONFIG.url || '').replace(/\/+$/, ''), K = CONFIG.chave, LSK = 'jcn-acesso';
  let sess = null, renovando = null;
  const lerGuardado = () => { try { return JSON.parse(localStorage.getItem(LSK)) || null; } catch (e) { return null; } };
  sess = lerGuardado();
  const guardar = s => { sess = s; try { if (s) localStorage.setItem(LSK, JSON.stringify(s)); else localStorage.removeItem(LSK); } catch (e) { } };
  const erroDe = (status, j, txt) => { const e = new Error((j && (j.message || j.msg || j.error_description || j.error)) || txt || ('Erro ' + status)); e.status = status; e.code = j && (j.code || j.error_code || j.error); e.detalhe = j; return e; };
  async function chamar(caminho, { method = 'GET', body, headers = {}, token, semLogin = false, cru = false } = {}) {
    const h = { apikey: K, ...headers };
    const t = token || (semLogin ? null : await tokenValido());
    h.Authorization = 'Bearer ' + (t || K);          // sem login, vai a própria chave pública (é assim que a biblioteca oficial do Supabase faz)
    let corpo = body;
    if (body != null && !(body instanceof Blob) && typeof body !== 'string') { corpo = JSON.stringify(body); h['Content-Type'] = 'application/json'; }
    let r;
    try { r = await fetch(U + caminho, { method, headers: h, body: corpo }); }
    catch (e) { const x = new Error('Sem conexão com o servidor. Confira a internet e tente de novo.'); x.rede = true; throw x; }
    if (cru) { if (!r.ok) { let j = null; try { j = await r.json(); } catch (e) { } throw erroDe(r.status, j); } return r; }
    const txt = await r.text(); let j = null; try { j = txt ? JSON.parse(txt) : null; } catch (e) { }
    if (!r.ok) throw erroDe(r.status, j, txt);
    return j;
  }
  // a senha vale por 1 hora no servidor; antes de vencer, troca-se o bilhete por outro sem pedir a senha de novo
  async function tokenValido() {
    if (!sess) return null;
    if (sess.expira - Date.now() > 60000) return sess.access_token;
    // outra aba deste navegador pode já ter renovado: usa o bilhete mais novo em vez de gastar um vencido
    const g = lerGuardado(); if (g && g.id === sess.id && g.expira > sess.expira) { sess = g; if (sess.expira - Date.now() > 60000) return sess.access_token; }
    if (!renovando) renovando = chamar('/auth/v1/token?grant_type=refresh_token', { method: 'POST', body: { refresh_token: sess.refresh_token }, semLogin: true })
      .then(j => { aceitar(j); return sess.access_token; })
      .catch(e => { if (e.rede) throw e;             // sem internet: o pedido falha com aviso de conexão, sem derrubar o login
        guardar(null); if (api.aoPerderSessao) setTimeout(api.aoPerderSessao, 0); return null; })
      .finally(() => { renovando = null; });
    return renovando;
  }
  const aceitar = j => guardar({ access_token: j.access_token, refresh_token: j.refresh_token, expira: Date.now() + (j.expires_in || 3600) * 1000, id: j.user.id, email: j.user.email });
  const filtro = f => Object.entries(f || {}).map(([k, v]) => encodeURIComponent(k) + '=' + (Array.isArray(v) ? 'in.(' + v.map(x => encodeURIComponent('"' + String(x).replace(/"/g, '\\"') + '"')).join(',') + ')' : v === null ? 'is.null' : 'eq.' + encodeURIComponent(v))).join('&');
  const pasta = c => String(c).split('/').map(encodeURIComponent).join('/');
  const api = {
    aoPerderSessao: null,                  // avisado quando o servidor não renova mais a sessão (senha trocada, conta removida)
    get id() { return sess ? sess.id : null; },
    get email() { return sess ? sess.email : null; },
    // ----- login
    async entrar(email, senha) { const j = await chamar('/auth/v1/token?grant_type=password', { method: 'POST', body: { email, password: senha }, semLogin: true }); aceitar(j); return sess.id; },
    async sair() { const t = sess && sess.access_token; guardar(null); if (t) { try { await chamar('/auth/v1/logout?scope=local', { method: 'POST', token: t, semLogin: true }); } catch (e) { } } },
    async sessaoValida() { return !!(await tokenValido()); },
    async trocarSenha(nova) { return chamar('/auth/v1/user', { method: 'PUT', body: { password: nova } }); },
    async regras() { return chamar('/auth/v1/settings', { semLogin: true }); },
    // cria o login de outra pessoa sem mexer na sessão de quem está logado
    async criarLogin(email, senha) { const j = await chamar('/auth/v1/signup', { method: 'POST', body: { email, password: senha }, semLogin: true }); const u = j.user || j; if (!u || !u.id) throw new Error('O servidor não devolveu o novo acesso.'); return { id: u.id, confirmado: !!(j.access_token || u.email_confirmed_at || u.confirmed_at) }; },
    // ----- banco
    sel(tabela, consulta = 'select=*') { return chamar('/rest/v1/' + tabela + '?' + consulta); },
    async ins(tabela, linhas, { conflito } = {}) { return chamar('/rest/v1/' + tabela + (conflito ? '?on_conflict=' + conflito : ''), { method: 'POST', body: linhas, headers: { Prefer: 'return=representation' + (conflito ? ',resolution=merge-duplicates' : '') } }); },
    async upd(tabela, onde, valores) { return chamar('/rest/v1/' + tabela + '?' + filtro(onde), { method: 'PATCH', body: valores, headers: { Prefer: 'return=representation' } }); },
    async del(tabela, onde) { return chamar('/rest/v1/' + tabela + '?' + filtro(onde), { method: 'DELETE', headers: { Prefer: 'return=representation' } }); },
    rpc(fn, args = {}) { return chamar('/rest/v1/rpc/' + fn, { method: 'POST', body: args }); },
    // funções do Supabase (Edge Functions), com o login de quem está usando
    async funcao(nome, corpo = {}) { try { return await chamar('/functions/v1/' + nome, { method: 'POST', body: corpo }); } catch (e) { if (e.detalhe && e.detalhe.erro) e.message = e.detalhe.erro; throw e; } },
    async token() { return tokenValido(); },
    // ----- arquivos
    async enviar(bucket, caminho, blob, tipo) { return chamar('/storage/v1/object/' + bucket + '/' + pasta(caminho), { method: 'POST', body: blob, headers: { 'Content-Type': tipo || blob.type || 'application/octet-stream', 'x-upsert': 'false', 'cache-control': 'max-age=3600' } }); },
    async baixar(bucket, caminho) { const r = await chamar('/storage/v1/object/authenticated/' + bucket + '/' + pasta(caminho), { cru: true }); return r.blob(); },
    async apagar(bucket, caminho) { return chamar('/storage/v1/object/' + bucket + '/' + pasta(caminho), { method: 'DELETE' }); },
    publico(caminho) { return U + '/storage/v1/object/public/publico/' + pasta(caminho); }
  };
  // login ou saída feitos em outra aba valem aqui também
  addEventListener('storage', ev => {
    if (ev.key !== LSK) return;
    const g = lerGuardado(), era = sess && sess.id; sess = g;
    if (era && (!g || g.id !== era) && api.aoPerderSessao) api.aoPerderSessao();
  });
  return api;
})();

/* =====================================================================
   PORTAIS (login, CMS, vendas internas, e-commerce)
   Autenticação simulada no protótipo; os perfis e permissões abaixo
   espelham as políticas RLS do schema.sql.
   ===================================================================== */
// Representante entra por Vendas internas como o vendedor, mas só faz pedidos: não cria contas nem altera nada.
const PAPEIS = { admin: 'Administrador', vendedor: 'Vendedor', representante: 'Representante', financeiro: 'Financeiro', rh_admin: 'RH administrativo', rh_assistente: 'RH assistente', ecommerce: 'E-commerce' };
const ehFin = u => !!u && (u.papel === 'admin' || u.papel === 'financeiro');      // confere PIX, aprova boleto, marca parcelas
const GRELHAS = { ferro: 'Ferro fundido', aco: 'Aço carbono' };
// o que distingue o item dentro do modelo, e o nome que vai para o pedido
const detalhe = p => p.grelha ? 'Grelha ' + GRELHAS[p.grelha].toLowerCase() : p.cor;
const rotulo = p => p.grelha ? `${p.nome}, grelha ${GRELHAS[p.grelha].toLowerCase()}` : p.cat === 'colors' ? `${p.nome} (${p.cor})` : p.nome;
// Fogão com as duas grelhas = dois produtos (código e preço próprios) do mesmo grupo: nas vitrines viram um cartão só.
// Aceita produtos ou pares { p, preco } (catálogo de uma loja).
function modelos(lista) { const m = new Map(); lista.forEach(x => { const p = x.p || x, k = p.grupo || p.id; if (!m.has(k)) m.set(k, []); m.get(k).push(x); }); return [...m.values()]; }
// Forno é opcional e é outro produto: aqui saem os fornos avulsos que servem no fogão e que a pessoa pode comprar
// (na loja, só os que o administrador liberou, pelo valor da conta).
function fornosDe(p, ctx, u) {
  const lib = ctx === 'loja' ? ((u || {}).liberados || {}) : null;
  return (p.fornos || []).map(prod).filter(f => f && f.ativo && !f.fora && (cat(f.cat) || {}).ativa && (lib ? lib[f.id] > 0 : ctx === 'site' ? precoSite(f) > 0 : f.preco > 0)).map(f => ({ p: f, preco: lib ? lib[f.id] : ctx === 'site' ? precoSite(f) : ctx === 'venda' ? comPct(f.preco, pctVenda()) : f.preco }));
}
const nomeForno = (f, curto) => f.nome.replace(/^Forno avulso\s+/i, '').replace(curto ? /\s*\(Perfil \d\)$/ : /^$/, '').replace(/^./, c => c.toUpperCase());   // na ficha do fogão o Perfil já está no título
const rotuloOpcoes = (varias, forno) => varias ? (forno ? 'Escolher grelha e forno' : 'Escolher a grelha') : 'Adicionar, com ou sem forno';
// Todo fogão mostra os dois blocos na ficha: grelha (obrigatória) e forno (opcional), mesmo quando só há uma grelha
// ou quando o forno já vem no fogão. A ficha fica igual em todos, e a pessoa vê por que não há o que escolher.
const specDe = (p, k) => { const s = (p.specs || []).find(x => String(x[0]).trim().toLowerCase() === k); return s ? s[1] : ''; };
const grelhaDe = p => p.grelha ? GRELHAS[p.grelha] : specDe(p, 'grelha');
const ehFogao = p => !!grelhaDe(p);
// menu de categorias em botões (catálogo, produtos, loja de e-commerce)
function chipsCats(cats, atual, act, todas = 'Todas') {
  return `<div class="ff-cats" role="group" aria-label="Categorias">${todas ? `<button class="chip${!atual ? ' on' : ''}" data-act="${act}" data-v="">${todas}</button>` : ''}${cats.map(c => `<button class="chip${c.id === atual ? ' on' : ''}" data-act="${act}" data-v="${esc(c.id)}">${esc(c.nome)}</button>`).join('')}</div>`;
}
// filtro dos fogões por número de bocas e por perfil (P5, P7, P8): usado no catálogo e no orçamento
const bocasDe = p => { const m = String(p.nome || '').match(/(\d+)\s*bocas?\b/i); return m ? +m[1] : +specDe(p, 'bocas') || 0; };
const perfilDe = p => { const m = (String(p.nome || '') + ' ' + specDe(p, 'linha')).match(/Perfil\s*(\d)/i); return m ? +m[1] : 0; };
function opcoesFogao(lista) {                                          // só aparece quando há o que escolher
  const b = [...new Set(lista.map(bocasDe).filter(Boolean))].sort((x, y) => x - y), pf = [...new Set(lista.map(perfilDe).filter(Boolean))].sort();
  return { bocas: b.length > 1 ? b : [], perfil: pf.length > 1 ? pf : [] };
}
function filtrarFogao(lista, f) {
  const o = opcoesFogao(lista);
  return lista.filter(p => (!f.bocas || !o.bocas.length || bocasDe(p) === +f.bocas) && (!f.perfil || !o.perfil.length || perfilDe(p) === +f.perfil));
}
// as duas fileiras de botões; "act" recebe data-k (bocas/perfil) e data-v
function chipsFogao(lista, f, act, extra = '') {
  const o = opcoesFogao(lista); if (!o.bocas.length && !o.perfil.length) return '';
  const conta = (k, v) => filtrarFogao(lista, { ...f, [k]: v }).length;
  const fila = (k, rot, vals, txt) => vals.length ? `<div class="ff-linha" role="group" aria-label="${rot}"><span class="ff-rot">${rot}</span>
    <button class="chip${!f[k] ? ' on' : ''}" data-act="${act}" data-k="${k}" data-v=""${extra}>Todos</button>${vals.map(v => `<button class="chip${+f[k] === v ? ' on' : ''}" data-act="${act}" data-k="${k}" data-v="${v}"${extra} ${conta(k, v) ? '' : 'disabled'}>${txt(v)}</button>`).join('')}</div>` : '';
  return `<div class="ff">${fila('bocas', 'Bocas', o.bocas, v => v + (v === 1 ? ' boca' : ' bocas'))}${fila('perfil', 'Perfil', o.perfil, v => 'P' + v)}</div>`;
}
const ONDE = { loja: ['Adicionar ao carrinho', 'no carrinho'], site: ['Adicionar à sacola', 'na sacola'], venda: ['Adicionar ao orçamento', 'no orçamento'] };
const NAV = {
  admin: [['produtos', 'Produtos'], ['categorias', 'Categorias'], ['conteudo', 'Site e galeria'], ['catalogo', 'Tabela de preços'], ['regioes', 'Preços por região'], ['lojas', 'Contas e-commerce'], ['orcamentos', 'Orçamentos'], ['pedidos', 'Pedidos'], ['financeiro', 'Financeiro'], ['whatsapp', 'WhatsApp'], ['ligacoes', 'Ligações'], ['clientes', 'Possíveis clientes'], ['rel-lig', 'Relatório de ligações'], ['galeria', 'Galeria de fotos'], ['rh', 'Currículos (RH)'], ['rh-agenda', 'Reuniões do RH'], ['avisos', 'Avisos no Telegram'], ['usuarios', 'Usuários']],
  vendedor: [['catalogo', 'Catálogo e preços'], ['orcamentos', 'Orçamentos'], ['pedidos', 'Pedidos'], ['whatsapp', 'WhatsApp'], ['ligacoes', 'Ligações'], ['clientes', 'Possíveis clientes'], ['lojas', 'Contas e-commerce'], ['galeria', 'Galeria de fotos']],
  representante: [['catalogo', 'Catálogo e preços'], ['orcamentos', 'Orçamentos'], ['pedidos', 'Meus pedidos'], ['galeria', 'Galeria de fotos']],
  financeiro: [['financeiro', 'Financeiro'], ['pedidos', 'Pedidos']],
  rh_admin: [['rh', 'Currículos'], ['rh-agenda', 'Reuniões'], ['rh-equipe', 'Equipe do RH']],
  rh_assistente: [['rh', 'Currículos'], ['rh-agenda', 'Reuniões']],
  ecommerce: [['loja', 'Produtos'], ['carrinho', 'Carrinho'], ['pedidos', 'Meus pedidos'], ['galeria', 'Galeria de fotos']]
};
const PIX = { sem: ['Sem comprovante', 'warn'], analise: ['Comprovante em análise', 'info'], verificado: ['PIX verificado', 'ok'], recusado: ['Comprovante recusado', 'bad'] };
const ENVIO = { aguardando: ['Aguardando pagamento', ''], expedicao: ['Em expedição', 'info'], enviado: ['Enviado', 'ok'] };
// Pagamento: PIX (comprovante conferido) ou, nos pedidos lançados pelo vendedor, boleto parcelado.
// O boleto só vale depois de aprovado pelo financeiro (administração); até lá o pedido não segue para a expedição.
const BOLETO_DIAS = [1, 2, 3, 4, 5, 15, 28, 30, 45, 60, 75, 90];
const BOLETO = { pendente: ['Boleto aguardando o financeiro', 'warn'], aprovado: ['Boleto aprovado', 'ok'], recusado: ['Boleto recusado', 'bad'] };
const ehBoleto = p => !!(p.pagamento && p.pagamento.forma === 'boleto');
const pagoOk = p => ehBoleto(p) ? p.pagamento.status === 'aprovado' : p.pix.status === 'verificado';
const paraConferir = p => !p.cancelado && (ehBoleto(p) ? p.pagamento.status === 'pendente' : p.pix.status === 'analise');
const chipPag = p => chip(ehBoleto(p) ? BOLETO[p.pagamento.status] : PIX[p.pix.status]);
const somaDias = (iso, d) => { const t = new Date(iso + 'T12:00:00'); t.setDate(t.getDate() + d); return t.toISOString().slice(0, 10); };
const hojeISO = () => { const t = new Date(); return new Date(t.getTime() - t.getTimezoneOffset() * 60000).toISOString().slice(0, 10); };
// parcelas iguais, em centavos; a diferença do arredondamento vai na última. O prazo conta da data do pedido.
function planoBoleto(total, dias, base) {
  const c = Math.round(total * 100), n = dias.length, cada = Math.floor(c / n);
  return dias.map((d, i) => ({ n: i + 1, de: n, dias: d, vence: somaDias(base, d), valor: (i === n - 1 ? c - cada * (n - 1) : cada) / 100 }));
}
const parcelasDe = p => planoBoleto(totalPedido(p), p.pagamento.dias, p.criado).map(x => ({ ...x, recebida: (p.pagamento.recebidas || []).includes(x.dias) }));
const prazosTxt = dias => dias.length + (dias.length > 1 ? ' parcelas: ' : ' parcela: ') + dias.join(', ') + (dias.length === 1 && dias[0] === 1 ? ' dia' : ' dias');
// loja de e-commerce -> vendedor responsável por ela
const vendedores = () => state.usuarios.filter(u => u.papel === 'vendedor');
const respDe = p => p.origem === 'ecommerce' ? ((user(p.vendedor) || {}).vendedorResp || null) : null;
let sessao = null, scrollSite = 0;
const eu = () => state.usuarios.find(u => u.id === sessao && u.ativo) || null;
const user = id => state.usuarios.find(u => u.id === id);
const chip = ([t, c]) => `<span class="chip ${c}">${esc(t)}</span>`;
const kb = n => n > 1048576 ? (n / 1048576).toFixed(1).replace('.', ',') + ' MB' : Math.max(1, Math.round(n / 1024)) + ' KB';
const precoTxt = v => v > 0 ? brl(v) : 'A definir';
// Acréscimo por região: cada produto tem um preço só (a tabela) e cada região soma a sua % (atualização 13 do banco).
const regioes = () => state.regioes || [];
const regiaoDaUF = uf => regioes().find(r => r.ufs.includes(String(uf || '').trim().toUpperCase())) || null;
const comPct = (v, pct) => v > 0 ? Math.round(v * (1 + (pct || 0) / 100) * 100) / 100 : 0;
const pctTxt = n => (n > 0 ? '+' : n < 0 ? '−' : '') + String(Math.abs(n)).replace('.', ',') + '%';
const ufDeCidade = t => { const m = String(t || '').trim().match(/(?:^|[\s\/,-])([A-Za-z]{2})\.?\s*$/); return m && UFS.includes(m[1].toUpperCase()) ? m[1].toUpperCase() : ''; };
const regVenda = () => regioes().find(r => r.id === ui.regVenda) || null;            // região escolhida em "Catálogo e preços"
const pctVenda = () => (regVenda() || {}).pct || 0;   // o catálogo não traz preços: zero é "ainda sem preço"
const subtotalPedido = p => dinheiro(p.itens.reduce((s, i) => s + i.qtd * i.preco, 0));
const descontoPedido = p => p.desconto > 0 && (p.pagamento || {}).forma === 'pix' ? dinheiro(subtotalPedido(p) * p.desconto / 100) : 0;   // desconto do PIX que veio do orçamento
const totalPedido = p => dinheiro(subtotalPedido(p) - descontoPedido(p));
const novoPedidoVazio = () => ({ cliente: { nome: '', doc: '', cidade: '' }, itens: [], obs: '', comprovante: null, forma: 'pix', dias: [] });

function abrirApp(portal) {
  if (portal) ui.portal = portal;
  scrollSite = scrollY; $('#site').hidden = true; $('#app').hidden = false; scrollTo(0, 0); renderApp();
  try { sessionStorage.setItem('jcn-area', '1'); } catch (e) { }
  const v = $('#vitrine'); if (v) v.innerHTML = '';                    // a loja do site só existe na tela enquanto o site está aberto
}
function voltarSite() {
  fecharDrawer(); $('#app').hidden = true; $('#site').hidden = false; renderSite(); scrollTo(0, scrollSite); quadro();
  try { sessionStorage.removeItem('jcn-area'); } catch (e) { }
}
function entrarComo(u) {
  sessao = u.id;
  ui.erro = ''; ui.galBusca = ''; ui.galCat = ''; ui.view = NAV[u.papel][0][0]; ui.ligTela = ''; ui.leads = null; ui.pedido = null; ui.orcEd = null; ui.orcLista = null; ui.carrinho = null; ui.checkout = null; ui.acesso = null; renderApp(); scrollTo(0, 0);
}

function renderApp() {
  telaVelha = false;
  const u = eu(), app = $('#app');
  if (!u) { if (wzT) { clearInterval(wzT); wzT = null; W.pronto = false; W.aberta = null; W.conversas = []; } app.innerHTML = vLogin(); $('.login-art').style.backgroundImage = `url(${IMG.cover})`; return; }
  if ((u.papel === 'admin' || u.papel === 'vendedor') && !wzT) wzLigar();         // WhatsApp: novidades e avisos de conversa nova
  const nav = (NAV[u.papel] || NAV.vendedor).filter(n => n[0] !== 'whatsapp' || wzMenu(u)); if (!nav.find(n => n[0] === ui.view)) ui.view = nav[0][0];
  const views = { produtos: vProdutos, categorias: vCategorias, conteudo: vConteudo, catalogo: vCatalogo, regioes: vRegioes, lojas: vLojas, loja: vLoja, carrinho: vCarrinho, 'novo-pedido': vNovoPedido, orcamentos: vOrcamentos, pedidos: vPedidos, financeiro: vFinanceiro, usuarios: vUsuarios, galeria: vGaleria, rh: vRH, 'rh-agenda': vAgendaRH, 'rh-equipe': vEquipeRH, avisos: vAvisos, ligacoes: vLigacoes, clientes: vClientes, 'rel-lig': vRelLig, whatsapp: vWhatsapp };
  const selo = id => { if (id === 'ligacoes') return seloLig(u); const n = id === 'whatsapp' ? W.minhasNovas + W.naoLidas : id === 'carrinho' ? qtdCarrinho() : (id === 'pedidos' || id === 'financeiro') && ehFin(u) ?  state.pedidos.filter(p => id === 'financeiro' ? ehBoleto(p) && paraConferir(p) : paraConferir(p)).length : 0; return n ? `<span class="badge" aria-label="${n} ${id === 'carrinho' ? 'no carrinho' : id === 'whatsapp' ? 'no WhatsApp' : id === 'financeiro' ? 'boletos para aprovar' : 'com pagamento para conferir'}">${n}</span>` : ''; };
  app.innerHTML = `<div class="shell">
    <aside class="side">
      <span class="logo on-dark"><b>JCN</b><i>GOURMET</i></span>
      <div class="who"><b>${esc(u.nome)}</b>${esc(PAPEIS[u.papel])}, ${esc(u.empresa)}</div>
      <nav aria-label="Portal">${nav.map(([id, t]) => `<button data-act="nav" data-view="${id}" ${id === ui.view ? 'aria-current="page"' : ''}>${t}${selo(id)}</button>`).join('')}</nav>
      <div class="bottom"><button data-act="voltar-site">Ver o site</button>${u.papel !== 'ecommerce' && u.papel !== 'admin' ? `<button data-act="meu-tg">Meu Telegram${meuTG(u) ? ' ✓' : ''}</button>` : ''}<button data-act="minha-senha">Trocar senha</button><button data-act="sair">Sair</button></div>
    </aside>
    <section class="main">${views[ui.view](u)}</section></div>`;
}

/* ---------- login ---------- */
const PORTAIS = {
  vendas: ['Equipe JCN', 'Para a equipe JCN: vendas e representantes, financeiro e RH. Cada login vê só o setor dele.', 'Entrar'],
  ecommerce: ['E-commerce', 'Para lojas online cadastradas pela JCN: produtos e valores liberados para a sua conta, carrinho, pagamento por PIX e envio das etiquetas.', 'Entrar na Área do E-commerce']
};
const portalDe = u => u.papel === 'ecommerce' ? 'ecommerce' : 'vendas';
function vLogin() {
  if (!PORTAIS[ui.portal]) ui.portal = 'vendas';
  const pt = ui.portal, loja = pt === 'ecommerce';
  return `<div class="login">
    <div class="login-art">
      <span class="logo on-dark"><b>JCN</b><i>GOURMET</i></span>
      <div><h1>Colors</h1><p>Área de login da JCN Gourmet: vendas internas e lojas de e-commerce, cada uma com o seu acesso.</p></div>
    </div>
    <div class="login-form">
      <button class="btn ghost sm" style="align-self:flex-start" data-act="voltar-site">Voltar ao site</button>
      <h2>Entrar</h2>
      <div class="tabs" role="tablist">
        ${Object.entries(PORTAIS).map(([k, v]) => `<button role="tab" aria-selected="${k === pt}" data-act="portal" data-portal="${k}">${v[0]}</button>`).join('')}
      </div>
      <p class="note" style="margin:0">${PORTAIS[pt][1]}</p>
      <label class="field"><span>${loja ? 'Login' : 'E-mail'}</span><input id="lgEmail" type="text" autocomplete="username" autocapitalize="none" spellcheck="false"></label>
      <label class="field"><span>Senha</span><input id="lgSenha" type="password" autocomplete="current-password"></label>
      ${ui.erro ? `<p class="err" role="alert" style="margin:0">${esc(ui.erro)}</p>` : ''}
      <button class="btn" data-act="entrar">${PORTAIS[pt][2]}</button>
      <p class="note" style="margin:0">${loja ? 'O login e a senha de cada loja são criados pela JCN Gourmet. Se você esqueceu a senha, peça uma nova ao seu vendedor.' : 'Use o e-mail e a senha que a administração da JCN cadastrou para você.'}</p>
    </div></div>`;
}

/* ---------- CMS: produtos ---------- */
function vProdutos() {
  const f = ui.filtroCat || '', q = (ui.buscaProd || '').trim().toLowerCase(), todos = state.catalogo.produtos;
  const semPreco = p => !(p.preco > 0);
  const lista0 = todos.filter(p => (!f || p.cat === f) && (!ui.soSemPreco || semPreco(p)) && (!q || (p.nome + ' ' + p.codigo + ' ' + detalhe(p)).toLowerCase().includes(q)));
  const ffp = ui.ffProd || (ui.ffProd = { bocas: '', perfil: '' }), lista = filtrarFogao(lista0, ffp);
  const nSem = todos.filter(semPreco).length;
  return `<h1>Produtos</h1><p class="sub">Edite fotos, preços e especificações. O que estiver ativo aparece no site e nas tabelas de preço, sem mexer em código.</p>
  ${chipsCats(state.catalogo.categorias, f, 'cat-prod')}
  ${chipsFogao(lista0, ffp, 'ff-prod')}
  <div class="bar">
    <label class="sr" for="bp">Buscar produto</label><input id="bp" class="inp" style="width:min(16rem,100%)" type="search" placeholder="Buscar por nome ou código" data-chg="busca-prod" value="${esc(ui.buscaProd || '')}">
    <label class="check" style="font-weight:600"><input type="checkbox" id="sp" data-act="so-sem-preco" ${ui.soSemPreco ? 'checked' : ''}>Só sem preço</label>
    <span class="grow"></span><button class="btn" data-act="novo-produto">Adicionar produto</button></div>
  <p class="note" style="margin:-4px 0 12px">${lista.length} de ${todos.length} produtos.${nSem ? ` ${nSem} ainda sem preço: enquanto o preço estiver "A definir", o item não entra em pedidos.` : ''}</p>
  ${lista.length ? `<div class="tbl-wrap"><table class="tbl"><thead><tr><th></th><th>Produto</th><th>Código</th><th>Categoria</th><th class="num">Preço</th><th>Ativo</th><th></th></tr></thead><tbody>
  ${lista.map(p => `<tr><td><div class="thumb">${p.fotos[0] ? `<img loading="lazy" src="${src(p.fotos[0])}" alt="">` : ''}</div></td>
    <td><b>${esc(p.nome)}</b><br><span class="note">${p.grelha ? '' : `<i class="sw" style="background:${esc(p.hex)}"></i>`}${esc(detalhe(p))}${p.grupo ? ' · faz par com ' + esc(state.catalogo.produtos.filter(x => x.grupo === p.grupo && x.id !== p.id).map(x => x.codigo || x.nome).join(', ')) : ''}</span></td>
    <td>${esc(p.codigo) || '<span class="note">sem código</span>'}</td><td>${esc((cat(p.cat) || {}).nome || '')}</td><td class="num">${semPreco(p) ? '<span class="chip warn">A definir</span>' : brl(p.preco)}</td>
    <td><input type="checkbox" class="toggle" data-act="toggle-prod" data-id="${esc(p.id)}" ${p.ativo ? 'checked' : ''} aria-label="${esc(p.nome)} ativo"></td>
    <td><button class="btn ghost sm" data-act="editar-produto" data-id="${esc(p.id)}">Editar</button></td></tr>`).join('')}
  </tbody></table></div>` : `<div class="empty">Nenhum produto com este filtro.</div>`}
  <p class="note">Cadastro conforme o Catálogo JCN 2026 e a Tabela de preços JCN de julho de 2026.</p>`;
}
function dProduto(d) {
  const novo = !prod(d.id);
  return `<h2 class="dt">${novo ? 'Novo produto' : 'Editar ' + esc(d.nome)}</h2>
  <div class="rows">
    <div class="grid2"><label class="field"><span>Nome</span><input data-f="nome" value="${esc(d.nome)}"></label><label class="field"><span>Código do modelo</span><input data-f="codigo" value="${esc(d.codigo)}"></label></div>
    <div class="grid2"><label class="field"><span>Categoria</span><select data-f="cat">${state.catalogo.categorias.map(c => `<option value="${esc(c.id)}" ${c.id === d.cat ? 'selected' : ''}>${esc(c.nome)}</option>`).join('')}</select></label>
      <label class="field"><span>Nome da cor</span><input data-f="cor" value="${esc(d.cor)}"></label></div>
    <div class="grid2"><label class="field"><span>Amostra da cor</span><input type="color" data-f="hex" value="${esc(d.hex)}"></label><label class="field"><span>Frase de destaque</span><input data-f="slogan" value="${esc(d.slogan)}"></label></div>
    <label class="field"><span>História ou descrição</span><textarea data-f="historia">${esc(d.historia)}</textarea></label>
  </div>
  <div class="panel" style="margin-top:16px"><h2>Especificações técnicas</h2><div class="rows">
    ${d.specs.map((s, i) => `<div class="row-line" style="grid-template-columns:1fr 1.4fr auto"><input class="inp" aria-label="Item" data-f="specs.${i}.0" value="${esc(s[0])}"><input class="inp" aria-label="Valor" data-f="specs.${i}.1" value="${esc(s[1])}"><button class="btn ghost sm" data-act="spec-rem" data-i="${i}" aria-label="Remover linha">×</button></div>`).join('')}
    <button class="btn ghost sm" style="justify-self:start" data-act="spec-add">Adicionar linha</button></div></div>
  <div class="panel"><h2>Preço</h2><div class="grid2">
    <label class="field"><span>Tabela JCN (R$)</span><input id="pdPreco" type="number" min="0" step="0.01" inputmode="decimal" data-f="preco" data-num value="${esc(d.preco)}"></label></div>
    <p class="note" style="margin:8px 0 0">Zero deixa o produto "A definir": ele não entra em pedidos até ter preço.</p>
    <label class="check" style="margin-top:10px"><input type="checkbox" data-f="mostrar_preco" ${d.mostrar_preco ? 'checked' : ''}>Mostrar o preço no site</label></div>
  <div class="panel"><h2>Opção de grelha</h2><div class="grid2">
    <label class="field"><span>Grelha deste código</span><select id="pdGrelha" data-f="grelha"><option value="">Não se aplica</option>${Object.entries(GRELHAS).map(([k, t]) => `<option value="${k}" ${k === d.grelha ? 'selected' : ''}>${t}</option>`).join('')}</select></label>
    <label class="field"><span>Mesmo fogão com a outra grelha</span><select id="pdPar" data-f="par"><option value="">Nenhum</option>${state.catalogo.produtos.filter(x => x.id !== d.id && x.cat === d.cat && x.grelha).map(x => `<option value="${esc(x.id)}" ${x.id === d.par ? 'selected' : ''}>${esc(x.codigo || 'sem código')} · ${esc(rotulo(x))}</option>`).join('')}</select></label></div>
    <p class="note" style="margin:8px 0 0">Dois códigos ligados aqui aparecem como um fogão só para o vendedor e para a loja, que escolhem a grelha ao abrir o produto.</p></div>
  ${d.cat === 'fornosavulsos' ? '' : (() => { const fs = state.catalogo.produtos.filter(x => x.cat === 'fornosavulsos' && x.id !== d.id), n = (d.fornos || []).length;
    return fs.length ? `<details class="panel dobra" ${n ? 'open' : ''}><summary><h2>Forno opcional</h2><span class="note" id="pdFornosN">${n ? n + (n > 1 ? ' fornos' : ' forno') : 'nenhum'}</span></summary>
    <p class="note" style="margin:0 0 10px">Marque os fornos avulsos que servem neste fogão. Na ficha, depois da grelha, a pessoa pode levar um deles ou ficar sem forno. O forno entra no pedido como item separado, pelo preço dele.${d.grelha ? ' Vale também para o código da outra grelha.' : ''}</p>
    <div class="marcas">${fs.map(f => `<label class="check"><input type="checkbox" data-act="forno-serve" data-id="${esc(f.id)}" ${(d.fornos || []).includes(f.id) ? 'checked' : ''}>${esc(nomeForno(f))} <span class="note">${esc(f.codigo)} · ${precoTxt(f.preco)}</span></label>`).join('')}</div></details>` : ''; })()}
  <div class="panel"><h2>Fotos</h2><div class="photos">
    ${d.fotos.map((r, i) => `<div class="ph"><img src="${src(r)}" alt=""><button data-act="foto-rem" data-i="${i}" aria-label="Remover foto">×</button></div>`).join('')}
    <label tabindex="0" class="btn ghost sm" style="align-self:center">Adicionar fotos<input type="file" accept="image/*" multiple hidden data-file="foto-produto"></label></div>
    <p class="note" style="margin:8px 0 0">A primeira foto é a principal. As imagens são reduzidas antes de salvar.</p></div>
  <label class="check"><input type="checkbox" data-f="ativo" ${d.ativo ? 'checked' : ''}>Ativo no site e nas tabelas de preço</label>
  <div class="foot"><button class="btn" data-act="salvar-produto">Salvar produto</button><button class="btn ghost" data-act="fechar">Cancelar</button>
    ${novo ? '' : `<span style="flex:1"></span><button class="btn danger" data-act="remover-produto" data-confirm="Confirmar remoção">Remover produto</button>`}</div>`;
}

/* ---------- CMS: categorias e conteúdo ---------- */
function vCategorias() {
  return `<h1>Categorias</h1><p class="sub">Organize o catálogo. Categorias inativas somem do site, junto com seus produtos.</p>
  <div class="tbl-wrap"><table class="tbl"><thead><tr><th>Nome</th><th class="num">Produtos</th><th>Ativa</th><th></th></tr></thead><tbody>
  ${state.catalogo.categorias.map(c => { const n = state.catalogo.produtos.filter(p => p.cat === c.id).length; return `<tr>
    <td><input class="inp" aria-label="Nome da categoria" data-chg="cat-nome" data-id="${esc(c.id)}" value="${esc(c.nome)}"></td><td class="num">${n}</td>
    <td><input type="checkbox" class="toggle" data-act="toggle-cat" data-id="${esc(c.id)}" ${c.ativa ? 'checked' : ''} aria-label="${esc(c.nome)} ativa"></td>
    <td><button class="btn danger sm" data-act="cat-rem" data-id="${esc(c.id)}" data-confirm="Confirmar" ${n || c.id === 'colors' ? 'disabled title="Mova ou remova os produtos antes"' : ''}>Remover</button></td></tr>`; }).join('')}
  </tbody></table></div>
  <div class="bar" style="margin-top:14px"><label class="sr" for="novaCat">Nova categoria</label><input id="novaCat" class="inp" style="max-width:20rem" placeholder="Nome da nova categoria"><button class="btn" data-act="cat-add">Criar categoria</button></div>`;
}
function vConteudo() {
  const c = state.conteudo;
  const campo = (k, t, area) => `<label class="field"><span>${t}</span>${area ? `<textarea data-chg="conteudo" data-k="${k}">${esc(c[k])}</textarea>` : `<input data-chg="conteudo" data-k="${k}" value="${esc(c[k])}">`}</label>`;
  return `<h1>Site e galeria</h1><p class="sub">Textos da abertura e das cenas, e as fotos da seção "De perto". As mudanças valem assim que você sai do campo.</p>
  <div class="panel"><h2>Abertura</h2><div class="rows">${campo('heroTitulo', 'Título')}${campo('heroTexto', 'Texto de apoio', 1)}</div></div>
  <div class="panel"><h2>Legendas das cozinhas</h2><div class="rows">${campo('txtG', 'Cozinha gourmet', 1)}${campo('txtR', 'Cozinha residencial', 1)}</div></div>
  <div class="panel"><h2>Galeria</h2><div class="photos">
    ${c.galeria.map((r, i) => `<div class="ph ph-rm"><img src="${src(r)}" alt=""><button class="rm" data-act="gal-rem" data-i="${i}" data-confirm="Confirmar" aria-label="Remover foto ${i + 1}">Remover</button></div>`).join('')}
    <label tabindex="0" class="btn ghost sm" style="align-self:center">Adicionar fotos<input type="file" accept="image/*" multiple hidden data-file="foto-galeria"></label></div></div>
  <div class="panel"><h2>Loja do site (consumidor final)</h2>
    <p class="note" style="margin:0 0 10px">Fica no fim da página inicial, depois das outras linhas. Mostra os produtos ativos que têm preço, pelo valor da tabela JCN mais o acréscimo abaixo. Os pedidos chegam em Pedidos, com a origem "Loja do site".</p>
    <div class="grid2"><label class="field"><span>Acréscimo sobre a tabela (%)</span><input id="ljAcr" type="number" min="0" max="500" step="0.5" inputmode="decimal" data-chg="loja-site" data-k="acrescimo" value="${esc(c.loja.acrescimo)}"></label>
      <p class="note" id="ljExemplo" style="align-self:end;margin:0 0 8px">${(() => { const z = state.catalogo.produtos.find(p => p.preco > 0); return z ? `Exemplo: ${esc(z.nome)} sai de ${brl(z.preco)} na tabela para ${brl(precoSite(z))} no site.` : ''; })()}</p></div>
    <label class="check" style="margin-top:10px"><input type="checkbox" id="ljAtiva" data-chg="loja-site" data-k="ativa" ${c.loja.ativa ? 'checked' : ''}>Loja aberta na página inicial</label></div>
  <div class="panel"><h2>Outras linhas (esteira da página inicial)</h2>
    <p class="note" style="margin:0 0 10px">Depois da Linha Colors, a página passa por estas linhas na ordem abaixo, conforme a pessoa rola. Use fotos com fundo branco: o fundo some sobre o papel.</p>
    <div class="tbl-wrap"><table class="tbl" style="min-width:520px"><thead><tr><th></th><th>Linha</th><th>Categoria</th><th>Ativa</th><th></th></tr></thead><tbody>
    ${c.linhas.map((l, i) => `<tr><td><div class="thumb" style="background:#fff">${l.fotos[0] ? `<img src="${src(l.fotos[0])}" alt="">` : ''}</div></td>
      <td><b>${esc(l.titulo)}</b><br><span class="note">${i + 1}º na esteira</span></td><td>${esc((cat(l.cat) || {}).nome || '')}</td>
      <td><input type="checkbox" class="toggle" data-act="toggle-linha" data-id="${esc(l.id)}" ${l.ativo ? 'checked' : ''} aria-label="${esc(l.titulo)} ativa"></td>
      <td style="white-space:nowrap"><button class="btn ghost sm" data-act="linha-sobe" data-id="${esc(l.id)}" ${i ? '' : 'disabled'} aria-label="Mover ${esc(l.titulo)} para cima">↑</button>
        <button class="btn ghost sm" data-act="linha-desce" data-id="${esc(l.id)}" ${i < c.linhas.length - 1 ? '' : 'disabled'} aria-label="Mover ${esc(l.titulo)} para baixo">↓</button>
        <button class="btn ghost sm" data-act="editar-linha" data-id="${esc(l.id)}">Editar</button></td></tr>`).join('')}
    </tbody></table></div>
    <button class="btn sm" style="margin-top:10px" data-act="nova-linha">Adicionar linha</button></div>
  <button class="btn ghost" data-act="voltar-site">Ver no site</button>`;
}
function dLinha(d) {
  const nova = !state.conteudo.linhas.find(l => l.id === d.id);
  return `<h2 class="dt">${nova ? 'Nova linha' : 'Editar ' + esc(d.titulo)}</h2>
  <div class="rows">
    <div class="grid2"><label class="field"><span>Título</span><input data-f="titulo" value="${esc(d.titulo)}"></label><label class="field"><span>Nome curto (índice)</span><input data-f="curto" value="${esc(d.curto)}"></label></div>
    <label class="field"><span>Categoria</span><select data-f="cat">${state.catalogo.categorias.map(c => `<option value="${esc(c.id)}" ${c.id === d.cat ? 'selected' : ''}>${esc(c.nome)}</option>`).join('')}</select></label>
    <label class="field"><span>Texto</span><textarea data-f="texto">${esc(d.texto)}</textarea></label>
  </div>
  <div class="panel" style="margin-top:16px"><h2>Três destaques</h2><div class="rows">
    ${d.fatos.map((f, i) => `<div class="row-line" style="grid-template-columns:1fr 1.6fr"><input class="inp" aria-label="Rótulo ${i + 1}" placeholder="Rótulo" data-f="fatos.${i}.0" value="${esc(f[0])}"><input class="inp" aria-label="Valor ${i + 1}" placeholder="Valor" data-f="fatos.${i}.1" value="${esc(f[1])}"></div>`).join('')}</div></div>
  <div class="panel"><h2>Fotos (até duas)</h2><div class="photos">
    ${d.fotos.map((r, i) => `<div class="ph" style="background:#fff"><img src="${src(r)}" alt=""><button data-act="lfoto-rem" data-i="${i}" aria-label="Remover foto">×</button></div>`).join('')}
    ${d.fotos.length < 2 ? `<label tabindex="0" class="btn ghost sm" style="align-self:center">Adicionar fotos<input type="file" accept="image/*" multiple hidden data-file="foto-linha"></label>` : ''}</div></div>
  <label class="check"><input type="checkbox" data-f="bancada" ${d.bancada ? 'checked' : ''}>Produto de bancada (aparece sobre uma mesa desenhada)</label>
  <label class="check" style="margin-top:8px"><input type="checkbox" data-f="ativo" ${d.ativo ? 'checked' : ''}>Ativa na página inicial</label>
  <div class="foot"><button class="btn" data-act="salvar-linha">Salvar linha</button><button class="btn ghost" data-act="fechar">Cancelar</button>
    ${nova ? '' : `<span style="flex:1"></span><button class="btn danger" data-act="remover-linha" data-confirm="Confirmar remoção">Remover linha</button>`}</div>`;
}

/* ---------- vendas: catálogo pela tabela única, com a ficha do produto ---------- */
const fotoDe = (p, alt = '') => p.fotos[0] ? `<img loading="lazy" src="${src(p.fotos[0])}" alt="${esc(alt)}">` : '<span class="note">Sem foto</span>';
function vCatalogo(u) {
  const todos = vendaveis(), cats = state.catalogo.categorias.filter(c => todos.some(p => p.cat === c.id));
  if (!cats.some(c => c.id === ui.catVenda)) ui.catVenda = '';
  const q = (ui.buscaVenda || '').trim().toLowerCase();
  const achados0 = todos.filter(p => (!ui.catVenda || p.cat === ui.catVenda) && (!q || (p.nome + ' ' + p.codigo + ' ' + detalhe(p)).toLowerCase().includes(q)));
  const ff = ui.ffVenda || (ui.ffVenda = { bocas: '', perfil: '' }), achados = filtrarFogao(achados0, ff);
  const gs = new Set(achados.map(p => p.grupo).filter(Boolean)), lista = todos.filter(p => achados.includes(p) || gs.has(p.grupo));   // achou uma grelha, mostra o fogão com as duas
  const ms = modelos(lista); let sub = '';
  if (ui.regVenda && !regVenda()) ui.regVenda = '';
  const rg = regVenda(), pv = v => comPct(v, pctVenda()), comReg = regioes().length && !repCat();
  return `<h1>${u.papel === 'admin' ? 'Tabela de preços' : 'Catálogo e preços'}</h1><p class="sub">Tabela de preços JCN de julho de 2026${comReg ? ', com o acréscimo da região escolhida' : ''}. Abra um produto para ver a ficha; nos fogões com duas grelhas, a escolha entre ferro fundido e aço carbono aparece ali, junto com o forno, que é opcional.</p>
  ${chipsCats(cats, ui.catVenda, 'cat-venda')}
  <div class="bar">
    <label class="sr" for="bv">Buscar</label><input id="bv" class="inp" style="width:min(16rem,100%)" type="search" placeholder="Buscar por nome ou código" data-chg="busca-venda" value="${esc(ui.buscaVenda || '')}">
    ${comReg ? `<label class="sr" for="regVenda">Preços para a região</label><select id="regVenda" class="inp" style="width:auto;max-width:100%" data-chg="reg-venda">
      <option value="">Preço padrão (tabela, sem acréscimo)</option>${regioes().map(r => `<option value="${esc(r.id)}" ${rg && rg.id === r.id ? 'selected' : ''}>${esc(r.nome)}</option>`).join('')}</select>` : ''}</div>
  ${rg ? `<p class="note" style="margin:-4px 0 10px">Preços para <b>${esc(rg.nome)}</b>.</p>` : ''}
  ${chipsFogao(achados0, ff, 'ff-venda')}
  <p class="note" style="margin:-4px 0 12px">${ms.length} ${ms.length === 1 ? 'produto' : 'produtos'}, ${lista.length} ${lista.length === 1 ? 'código' : 'códigos'}.</p>
  ${ms.length ? `<div class="cards">${ms.map(g => { const p = g[0], varias = g.length > 1, ids = g.map(x => x.id).join(','), com = g.map(x => pv(x.preco)).filter(v => v > 0), fo = com.length && fornosDe(p, 'venda', u).length;
    let titulo = '';                                                   // com a categoria filtrada, os subgrupos da tabela viram títulos
    if (ui.catVenda && !q && (p.sub || '') !== sub) { sub = p.sub || ''; if (sub) titulo = `<h2 class="subh">${esc(sub)}</h2>`; }
    return titulo + `<div class="card"><button class="ph" data-act="ficha" data-ids="${esc(ids)}" data-ctx="venda" aria-label="Abrir ${esc(p.nome)}">${fotoDe(p)}</button>
    <h3>${esc(p.nome)}</h3><span class="note">${varias ? g.map(x => `${esc(GRELHAS[x.grelha])} ${esc(x.codigo)}`).join(' · ') : (p.grelha ? '' : `<i class="sw" style="background:${esc(p.hex)}"></i>`) + esc(detalhe(p)) + (p.codigo ? ', ' + esc(p.codigo) : '')}</span>
    <span class="price${com.length ? '' : ' nd'}">${varias && com.length ? 'A partir de ' + brl(Math.min(...com)) : precoTxt(com[0] || 0)}</span>
    ${fo ? '<span class="chip">Forno opcional</span>' : ''}
    ${varias || fo ? `<button class="btn sm" data-act="ficha" data-ids="${esc(ids)}" data-ctx="venda">${rotuloOpcoes(varias, fo)}</button>`
             : `<button class="btn ghost sm" data-act="add-ao-pedido" data-id="${esc(p.id)}" ${p.preco > 0 ? '' : 'disabled'}>${p.preco > 0 ? 'Adicionar ao orçamento' : 'Sem preço na tabela'}</button>`}</div>`; }).join('')}</div>`
  : `<div class="empty">Nenhum produto com este filtro.</div>`}`;
}
/* ---------- administração: acréscimo por região (estado) ---------- */
function vRegioes() {
  const ed = ui.regEd || (ui.regEd = regioes().map(r => ({ id: r.id, nome: r.nome, pct: r.pct, ufs: r.ufs.join(', ') })));
  const usados = new Set(ed.flatMap(r => String(r.ufs).toUpperCase().split(/[^A-Z]+/).filter(Boolean))), sem = UFS.filter(u => !usados.has(u));
  const z = state.catalogo.produtos.find(p => p.ativo && p.preco > 0 && p.cat !== 'colors') || state.catalogo.produtos.find(p => p.preco > 0), loja = state.conteudo.loja || {};
  return `<h1>Preços por região</h1><p class="sub">Cada produto tem um preço só, o da Tabela de preços (preço padrão). Cada região soma a sua porcentagem a esse preço.
    No orçamento, o preço sugerido segue o estado do cliente. Em "Catálogo e preços", o vendedor escolhe a região para ver os preços dela.</p>
  ${ui.regAviso ? `<p class="err" role="alert">${esc(ui.regAviso)}</p>` : ''}
  <div class="panel"><div class="tbl-wrap"><table class="tbl" id="tblRegioes" style="min-width:640px"><thead><tr><th style="width:26%">Região</th><th style="width:8.5rem">Acréscimo (%)</th><th style="width:38%">Estados (siglas)</th><th class="num">${z ? 'Exemplo' : ''}</th><th></th></tr></thead><tbody>
    ${ed.map((r, i) => `<tr><td><input class="inp" style="width:100%" aria-label="Nome da região ${i + 1}" data-reg="nome" data-i="${i}" value="${esc(r.nome)}"></td>
      <td><input class="inp" style="width:100%" type="number" step="0.5" min="-90" max="500" inputmode="decimal" aria-label="Acréscimo da região ${i + 1}" data-reg="pct" data-i="${i}" value="${esc(r.pct)}"></td>
      <td><input class="inp" style="width:100%" aria-label="Estados da região ${i + 1}" placeholder="Ex.: MG, RJ, ES (em branco: só para escolher no catálogo)" data-reg="ufs" data-i="${i}" value="${esc(r.ufs)}"></td>
      <td class="num note">${z ? brl(comPct(z.preco, +r.pct || 0)) : ''}</td>
      <td><button class="btn ghost sm" data-act="reg-rem" data-i="${i}" aria-label="Tirar a região ${i + 1}">×</button></td></tr>`).join('')}
    </tbody></table></div>
    <p class="note" style="margin:10px 0 0">${sem.length ? `Estados sem região (pagam o preço padrão): <b>${sem.join(', ')}</b>.` : 'Todos os estados estão em uma região.'}
      Use número negativo para desconto (ex.: -5 para colaborador).${z ? ` Exemplo: ${esc(z.nome)}, ${brl(z.preco)} na tabela.` : ''}</p>
    <div class="bar" style="margin:12px 0 0"><button class="btn ghost sm" data-act="reg-add">Adicionar região</button><span style="flex:1"></span>
      <button class="btn ghost" data-act="reg-desfazer">Desfazer mudanças</button><button class="btn" data-act="reg-salvar">Salvar regiões</button></div></div>
  <div class="panel"><h2>Loja do site e contas de e-commerce</h2><p class="note" style="margin:0">A loja do site (consumidor final) usa a tabela ${loja.acrescimo == null ? '' : '<b>' + pctTxt(Number(loja.acrescimo) || 0) + '</b>'}, em Site e galeria. As lojas de e-commerce têm valores próprios, em Contas e-commerce; a região não muda esses valores.</p></div>`;
}
function lerRegioes() {                                               // o que está nos campos, para gravar ou redesenhar sem perder a digitação
  document.querySelectorAll('[data-reg]').forEach(t => { const r = ui.regEd[+t.dataset.i]; if (r) r[t.dataset.reg] = t.value; });
}
/* Ficha do produto: aparece ao abrir um cartão. Se o fogão tem as duas grelhas, é aqui que se escolhe. */
function fichaOpcoes(dr, u) {                                          // variantes que quem abriu pode comprar, pelo preço que vale para essa pessoa
  const lib = dr.ctx === 'loja' ? (u.liberados || {}) : null, site = dr.ctx === 'site';      // no site: só o que tem preço, pela tabela + acréscimo
  return dr.ids.map(prod).filter(p => p && p.ativo && (!lib || lib[p.id] > 0) && (!site || (precoSite(p) > 0 && (cat(p.cat) || {}).ativa))).map(p => ({ p, preco: lib ? lib[p.id] : site ? precoSite(p) : comPct(p.preco, pctVenda()) }));
}
function dFicha(dr, u) {
  const ops = fichaOpcoes(dr, u);
  if (!ops.length) return `<h2 class="dt">Produto indisponível</h2><p class="note">Este produto não está mais disponível.</p><div class="foot"><button class="btn ghost" data-act="fechar">Fechar</button></div>`;
  if (!ops.some(o => o.p.id === dr.sel)) dr.sel = ops.length === 1 ? ops[0].p.id : null;       // com duas grelhas, nada vem marcado: a pessoa escolhe
  const at = ops.find(o => o.p.id === dr.sel) || null, p = (at || ops[0]).p, loja = dr.ctx === 'loja', varias = ops.length > 1;
  const semPreco = at && !(at.preco > 0);
  const fs = fornosDe(p, dr.ctx, u); if (!fs.some(f => f.p.id === dr.forno)) dr.forno = '';
  const fa = fs.find(f => f.p.id === dr.forno);
  return `<h2 class="dt">${esc(p.nome)}</h2>
  <div class="ficha"><div class="ph">${fotoDe(p, p.nome)}</div>
    <div class="ficha-lado">
    ${varias ? `<fieldset class="opts grelhas"><legend>Escolha a grelha <span class="opc obr">obrigatória</span></legend>${ops.map(o => `<label class="opt${o.p.id === dr.sel ? ' sel' : ''}"><input type="radio" name="fx" id="fx-${esc(o.p.id)}" value="${esc(o.p.id)}" data-act="ficha-sel" ${o.p.id === dr.sel ? 'checked' : ''}>
        <span class="on"><b>${esc(GRELHAS[o.p.grelha] || detalhe(o.p))}</b><small>${esc(o.p.codigo || 'sem código')}</small></span><span class="pv">${precoTxt(o.preco)}</span></label>`).join('')}</fieldset>`
      : `<p class="um"><span><b>${esc(detalhe(p))}</b><small>${esc(p.codigo || 'sem código')}</small></span><span class="pv">${precoTxt(at.preco)}</span></p>
        ${grelhaDe(p) ? `<div class="opts grelha-unica"><p class="leg">Grelha <span class="opc obr">obrigatória</span></p>
          <p class="opt sel fixa"><span class="bola" aria-hidden="true"></span><span class="on"><b>${esc(grelhaDe(p))}</b><small>Única grelha deste modelo, já escolhida</small></span></p></div>` : ''}`}
    </div></div>
  <div class="ficha-mais">
    ${fs.length ? `<fieldset class="opts fornos"><legend>Forno <span class="opc">opcional</span></legend>
      <label class="opt${fa ? '' : ' sel'}"><input type="radio" name="ff" id="ff-nenhum" value="" data-act="ficha-forno" ${fa ? '' : 'checked'}><span class="on"><b>Sem forno</b></span></label>
      ${fs.map(f => `<label class="opt${f === fa ? ' sel' : ''}"><input type="radio" name="ff" id="ff-${esc(f.p.id)}" value="${esc(f.p.id)}" data-act="ficha-forno" ${f === fa ? 'checked' : ''}>
        <span class="on"><b>${esc(nomeForno(f.p, true))}</b><small>${esc(f.p.codigo || 'sem código')}</small></span><span class="pv mais">+ ${brl(f.preco)}</span></label>`).join('')}</fieldset>`
    : ehFogao(p) ? `<div class="opts forno-info"><p class="leg">Forno <span class="opc">opcional</span></p>
      <p class="opt fixa"><span class="on">${specDe(p, 'forno interno') || specDe(p, 'forno') ? '<b>Este fogão já vem com forno</b><small>Não há forno avulso para escolher.</small>'
        : dr.ctx === 'loja' && (p.fornos || []).length ? '<b>Nenhum forno liberado para a sua conta</b><small>Peça a liberação ao seu contato comercial na JCN.</small>'
        : '<b>Este modelo não leva forno avulso</b><small>Os fornos avulsos servem nos fogões de piso de 2 a 6 bocas, Perfil 5 e Perfil 7.</small>'}</span></p></div>` : ''}
    ${at && !semPreco && fa ? `<p class="soma">Fogão ${brl(at.preco)} + forno ${brl(fa.preco)} = <b>${brl(at.preco + fa.preco)}</b> o conjunto. O forno entra como item separado, com o código dele.</p>` : ''}
    <div class="buyrow"><div class="qty"><button data-act="fq" data-d="-1" aria-label="Diminuir">−</button><input id="fq" type="number" min="1" max="999" step="1" inputmode="numeric" aria-label="Quantidade" data-chg="ficha-qtd" value="${dr.qtd || 1}"><button data-act="fq" data-d="1" aria-label="Aumentar">+</button></div>
      <button class="btn" data-act="ficha-add" ${at && !semPreco ? '' : 'disabled'}>${!at ? 'Escolha a grelha' : (ONDE[dr.ctx] || ONDE.venda)[0] + (fa ? ' com forno' : '')}</button></div>
    ${semPreco ? '<p class="note" style="margin:8px 0 0">Este código ainda não tem preço na tabela.</p>' : ''}
    ${at ? '' : '<p class="note" style="margin:8px 0 0">Cada grelha tem código e preço próprios. Marque uma das duas para continuar.</p>'}
  </div>
  ${at && p.historia ? `<p class="ficha-txt">${esc(p.historia)}</p>` : ''}
  ${at && p.specs.length ? `<table class="specs"><caption class="sr">Especificações de ${esc(rotulo(p))}</caption><tbody>${p.specs.map(([k, v]) => `<tr><th scope="row">${esc(k)}</th><td>${esc(v)}</td></tr>`).join('')}</tbody></table>` : ''}
  <div class="foot"><button class="btn ghost" data-act="fechar">Fechar</button></div>`;
}

/* ---------- vendas: lançar pedido ---------- */
function vNovoPedido(u) {
  const d = ui.pedido || (ui.pedido = novoPedidoVazio());
  const ativos = state.catalogo.produtos.filter(p => p.ativo && !p.fora);
  let total = 0;
  const linhas = d.itens.map((it, i) => { const p = prod(it.produto); const pr = p ? p.preco : 0; total += pr * (it.qtd || 0);
    return `<div class="row-line" style="grid-template-columns:minmax(0,2.2fr) 76px minmax(0,1fr) auto">
      <select class="inp" aria-label="Produto" data-chg="item-prod" data-i="${i}"><option value="">Escolha o produto</option>${state.catalogo.categorias.map(c => { const g = ativos.filter(a => a.cat === c.id); return g.length ? `<optgroup label="${esc(c.nome)}">${g.map(a => `<option value="${esc(a.id)}" ${a.id === it.produto ? 'selected' : ''}>${esc(rotulo(a))}${a.codigo ? ' · ' + esc(a.codigo) : ''}${a.preco > 0 ? '' : ' (sem preço)'}</option>`).join('')}</optgroup>` : ''; }).join('')}</select>
      <input class="inp" type="number" min="1" step="1" aria-label="Quantidade" data-chg="item-qtd" data-i="${i}" value="${esc(it.qtd)}">
      <span class="num" style="text-align:right;font-weight:600">${p ? (pr > 0 ? brl(pr * it.qtd) : 'A definir') : ''}</span>
      <button class="btn ghost sm" data-act="item-rem" data-i="${i}" aria-label="Remover item">×</button></div>`; }).join('');
  const comp = d.comprovante && state.arquivos[d.comprovante];
  return `<h1>Lançar pedido</h1><p class="sub">Registre a venda, escolha PIX ou boleto parcelado e acompanhe a expedição em Pedidos.</p>
  <div class="panel"><h2>Cliente</h2><div class="rows"><div class="grid2">
    <label class="field"><span>Nome ou razão social</span><input data-p="cliente.nome" value="${esc(d.cliente.nome)}"></label>
    <label class="field"><span>CPF ou CNPJ</span><input data-p="cliente.doc" inputmode="numeric" value="${esc(d.cliente.doc)}"></label></div>
    <label class="field"><span>Cidade e UF</span><input data-p="cliente.cidade" value="${esc(d.cliente.cidade)}"></label></div></div>
  <div class="panel"><h2>Itens</h2>
    ${montador(d, 'ped')}
    <div class="rows">${d.itens.length ? linhas : '<p class="note" style="margin:0">Nenhum item ainda. Escolha os produtos acima.</p>'}<button class="btn ghost sm" style="justify-self:start" data-act="item-add">Adicionar item pela lista</button></div>
    <p style="text-align:right;margin:12px 0 0;font:italic 800 1.5rem/1 var(--f-ui)">Total ${brl(total)}</p></div>
  <div class="panel"><h2>Pagamento</h2>
    <div class="opts formas" role="radiogroup" aria-label="Forma de pagamento">
      <label class="opt${d.forma !== 'boleto' ? ' sel' : ''}"><input type="radio" name="fpag" id="fpPix" value="pix" data-act="forma-pag" ${d.forma !== 'boleto' ? 'checked' : ''}><span class="on"><b>PIX</b><small>O cliente paga e você anexa o comprovante.</small></span></label>
      <label class="opt${d.forma === 'boleto' ? ' sel' : ''}"><input type="radio" name="fpag" id="fpBoleto" value="boleto" data-act="forma-pag" ${d.forma === 'boleto' ? 'checked' : ''}><span class="on"><b>Boleto parcelado</b><small>Precisa da aprovação do financeiro antes de seguir para a expedição.</small></span></label>
    </div>
    ${d.forma === 'boleto' ? `<h3 class="sub3">Vencimento das parcelas, em dias depois do pedido</h3>
      <div class="dias" role="group" aria-label="Dias de vencimento">${BOLETO_DIAS.map(x => `<label class="dia${d.dias.includes(x) ? ' on' : ''}"><input type="checkbox" id="bd-${x}" data-act="boleto-dia" data-d="${x}" ${d.dias.includes(x) ? 'checked' : ''}>${x}</label>`).join('')}</div>
      ${d.dias.length ? `<div class="tbl-wrap" style="margin-top:10px"><table class="tbl" id="planoBoleto" style="min-width:0"><thead><tr><th>Parcela</th><th>Prazo</th><th>Vencimento</th><th class="num">Valor</th></tr></thead><tbody>
        ${planoBoleto(total, d.dias, hojeISO()).map(x => `<tr><td>${x.n} de ${x.de}</td><td>${x.dias} ${x.dias === 1 ? 'dia' : 'dias'}</td><td>${dataBR(x.vence)}</td><td class="num">${brl(x.valor)}</td></tr>`).join('')}</tbody></table></div>`
      : '<p class="note" style="margin:10px 0 0">Marque um dia para cada parcela. Exemplo: 30, 60 e 90 para três boletos.</p>'}`
    : comp ? `<ul class="files" style="margin-top:10px">${arqLi(comp.id, 'comp-rem')}</ul>` : `<p class="note" style="margin:10px 0 8px">Se o cliente já pagou, anexe o comprovante (imagem ou PDF). Também dá para anexar depois, no pedido.</p>
    <label tabindex="0" class="btn ghost sm">Anexar comprovante<input type="file" accept="image/*,application/pdf" hidden data-file="comp-novo"></label>`}</div>
  <label class="field"><span>Observações</span><textarea data-p="obs">${esc(d.obs)}</textarea></label>
  <div class="bar" style="margin-top:14px"><button class="btn" data-act="lancar-pedido">Lançar pedido</button><button class="btn ghost" data-act="limpar-pedido">Limpar</button></div>`;
}

/* ---------- vendas: pedidos, PIX e etiquetas ---------- */
function arqLi(id, remAct, extra = '') {
  const m = state.arquivos[id]; if (!m) return '';
  return `<li><span class="nm">${esc(m.nome)}</span><span class="mt">${kb(m.tamanho)}, ${dataBR(m.em)}${m.local ? ', será enviado ao gravar' : ''}</span>${extra}
    <button class="btn ghost sm" data-act="ver-arq" data-id="${esc(id)}">Ver</button><button class="btn ghost sm" data-act="baixar-arq" data-id="${esc(id)}">Baixar</button>
    ${remAct ? `<button class="btn danger sm" data-act="${remAct}" data-id="${esc(id)}" data-confirm="Confirmar">Remover</button>` : ''}</li>`;
}
function vPedidos(u) {
  const lj = u.papel === 'ecommerce', f = ehFin(u) ? (ui.filtroPed || '') : '';
  const meus = state.pedidos.filter(p => ehFin(u) || p.vendedor === u.id || (u.papel === 'vendedor' && respDe(p) === u.id));   // o vendedor acompanha os pedidos das lojas dele
  const lista = meus.filter(p => !f || (f === 'cancelados' ? !!p.cancelado : f === 'ecommerce' || f === 'site' ? p.origem === f : f === 'analise' ? paraConferir(p) : f === 'boleto' ? ehBoleto(p) : p.origem !== 'ecommerce' && p.origem !== 'site')).sort((a, b) => b.numero - a.numero);
  const vazio = lj ? 'Nenhum pedido ainda. Escolha os produtos, monte o carrinho e envie o comprovante do PIX.' : f ? 'Nenhum pedido neste filtro.' : 'Nenhum pedido ainda. Use "Lançar pedido" para registrar a primeira venda.';
  return `<h1>${lj || u.papel === 'representante' ? 'Meus pedidos' : 'Pedidos'}</h1><p class="sub">${ehFin(u) ? 'Confira os comprovantes de PIX, aprove os boletos, baixe as etiquetas enviadas pelas lojas e libere a expedição.' : lj ? 'Acompanhe a conferência do PIX e a expedição. Abra um pedido para anexar mais etiquetas ou trocar o comprovante.' : u.papel === 'representante' ? 'Os pedidos que você lançou. Abra um pedido para acompanhar o pagamento e o envio.' : 'Seus pedidos e os das lojas de e-commerce que você atende. Abra um pedido para anexar o comprovante do PIX, ver a aprovação do boleto ou baixar a etiqueta.'}</p>
  ${ehFin(u) ? `<div class="bar"><label class="sr" for="fp">Filtrar pedidos</label><select id="fp" class="inp" style="width:auto" data-chg="filtro-ped">${[['', 'Todos os pedidos'], ['analise', 'Pagamentos para conferir'], ['boleto', 'Boleto parcelado'], ['site', 'Loja do site (consumidor final)'], ['ecommerce', 'Vindos do e-commerce'], ['interno', 'Lançados por vendedores'], ['cancelados', 'Cancelados']].map(([k, t]) => `<option value="${k}" ${k === f ? 'selected' : ''}>${t}</option>`).join('')}</select></div>` : ''}
  ${lista.length ? `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Nº</th><th>Data</th>${lj ? '<th>Itens</th>' : '<th>Cliente</th>'}${ehFin(u) ? '<th>Origem</th>' : ''}<th class="num">Total</th><th>Pagamento</th><th>Envio</th><th>Etiquetas</th><th></th></tr></thead><tbody>
  ${lista.map(p => `<tr${p.cancelado ? ' class="cancelado"' : ''}><td><b>${p.numero}</b></td><td>${dataBR(p.criado)}</td>${lj ? `<td>${p.itens.map(i => `${i.qtd} × ${esc(i.nome)}`).join('<br>')}</td>` : `<td>${esc(p.cliente.nome)}<br><span class="note">${esc(p.cliente.cidade)}</span>${u.papel === 'vendedor' && p.vendedor !== u.id ? '<br>' + chip(['E-commerce', 'info']) : ''}</td>`}
    ${ehFin(u) ? `<td>${p.origem === 'ecommerce' ? chip(['E-commerce', 'info']) : p.origem === 'site' ? chip(['Loja do site', 'ok']) : esc((user(p.vendedor) || {}).nome || '')}</td>` : ''}<td class="num">${brl(totalPedido(p))}</td>
    <td>${p.cancelado ? chip(['Cancelado', 'bad']) : chipPag(p)}</td><td>${p.cancelado ? '<span class="note">—</span>' : chip(ENVIO[p.envio])}</td><td>${p.etiquetas.length || '<span class="note">nenhuma</span>'}</td>
    <td><button class="btn ghost sm" data-act="abrir-pedido" data-id="${esc(p.id)}">Abrir</button></td></tr>`).join('')}
  </tbody></table></div>` : `<div class="empty">${vazio}</div>`}`;
}
function dPedido(p, u) {
  const canc = p.cancelado, admin = u.papel === 'admin';                         // pedido cancelado fica só para consulta, até desfazer
  const adm = admin && !canc, fin = ehFin(u) && !canc, lj = p.origem === 'ecommerce', dono = p.vendedor === u.id && !canc, comp = p.pix.arquivo && state.arquivos[p.pix.arquivo];
  const et = ['aguardando', 'expedicao', 'enviado'], ix = et.indexOf(p.envio), unidades = p.itens.reduce((s, i) => s + i.qtd, 0);
  const pode = adm || dono, bol = ehBoleto(p), pg = p.pagamento || {};          // o vendedor responsável por uma loja só acompanha
  const repr = u.papel === 'representante';                                       // representante só faz o pedido: depois, só envia o comprovante que faltar
  const trocaComp = pode && (adm || (repr ? ['sem', 'recusado'].includes(p.pix.status) : p.pix.status !== 'verificado')), maisEtq = pode && !repr && (adm || p.envio !== 'enviado'), tiraEtq = adm || (dono && !repr && p.envio === 'aguardando');
  return `<h2 class="dt">Pedido nº ${p.numero}</h2>
  <p style="margin:0 0 14px"><b>${esc(p.cliente.nome)}</b>${p.cliente.doc ? ', ' + esc(p.cliente.doc) : ''}<br><span class="note">${esc(p.cliente.cidade)}${p.cliente.cidade ? '. ' : ''}${lj ? `Enviado pela Área do E-commerce em ${dataBR(p.criado)}, com os valores liberados para a loja.${respDe(p) ? ' Vendedor responsável: ' + esc((user(respDe(p)) || {}).nome || '') + '.' : ''}` : p.origem === 'site' ? `Comprado na loja do site em ${dataBR(p.criado)}, pela tabela + ${p.acrescimo == null ? 20 : p.acrescimo}%.` : `Lançado em ${dataBR(p.criado)} por ${esc((user(p.vendedor) || {}).nome || '')}.`}</span></p>
  ${p.origem === 'site' ? `<div class="panel"><h2>Entrega e contato</h2><p style="margin:0">${esc(enderecoTxt(p.cliente.endereco))}</p>
    <p class="note" style="margin:6px 0 0">${esc([p.cliente.fone, p.cliente.email].filter(Boolean).join(' · '))}</p>
    <p class="note" style="margin:6px 0 0">O frete não entra no total: combine com o cliente antes de enviar.</p></div>` : ''}
  ${canc ? `<div class="aviso-canc" role="status"><b>Pedido cancelado</b> em ${dataBR(canc.em)}${canc.por && user(canc.por) ? ' por ' + esc(user(canc.por).nome) : ''}.${canc.motivo ? ' Motivo: ' + esc(canc.motivo) + '.' : ''} Ele não entra nas contas do financeiro e não segue para a expedição.</div>` : ''}
  <div class="tbl-wrap" style="margin-bottom:16px"><table class="tbl" style="min-width:0"><thead><tr><th>Item</th><th class="num">Qtd.</th><th class="num">Unitário</th><th class="num">Subtotal</th></tr></thead><tbody>
    ${p.itens.map(i => `<tr><td>${esc(i.nome)}${i.codigo ? `<br><span class="note">${esc(i.codigo)}</span>` : ''}</td><td class="num">${i.qtd}</td><td class="num">${brl(i.preco)}</td><td class="num">${brl(i.qtd * i.preco)}</td></tr>`).join('')}
    ${descontoPedido(p) ? `<tr><td colspan="3" class="num">Subtotal</td><td class="num">${brl(subtotalPedido(p))}</td></tr><tr><td colspan="3" class="num">Desconto PIX (${p.desconto}%)</td><td class="num">− ${brl(descontoPedido(p))}</td></tr>` : ''}
    <tr><td colspan="3" class="num"><b>Total</b></td><td class="num"><b>${brl(totalPedido(p))}</b></td></tr></tbody></table></div>
  ${p.obs ? `<p class="note">Observações: ${esc(p.obs)}</p>` : ''}
  ${bol ? `<div class="panel" id="painelBoleto"><h2>Boleto parcelado ${chip(BOLETO[pg.status])}</h2>
    <div class="tbl-wrap"><table class="tbl" style="min-width:0"><thead><tr><th>Parcela</th><th>Prazo</th><th>Vencimento</th><th class="num">Valor</th><th>${pg.status === 'aprovado' ? 'Recebida' : ''}</th></tr></thead><tbody>
      ${parcelasDe(p).map(x => `<tr><td>${x.n} de ${x.de}</td><td>${x.dias} ${x.dias === 1 ? 'dia' : 'dias'}</td><td>${dataBR(x.vence)}</td><td class="num">${brl(x.valor)}</td>
        <td>${pg.status !== 'aprovado' ? '' : fin ? `<input type="checkbox" class="toggle" data-act="parc-rec" data-id="${esc(p.id)}" data-d="${x.dias}" ${x.recebida ? 'checked' : ''} aria-label="Parcela ${x.n} recebida">` : chip(x.recebida ? ['Recebida', 'ok'] : ['Em aberto', ''])}</td></tr>`).join('')}</tbody></table></div>
    <p class="note" style="margin:8px 0 0">${pg.status === 'pendente' ? 'Aguardando a análise do financeiro. O pedido só segue para a expedição depois da aprovação.' : pg.status === 'aprovado' ? `Aprovado por ${esc((user(pg.por) || {}).nome || 'financeiro')} em ${dataBR(pg.em)}.` : `Recusado por ${esc((user(pg.por) || {}).nome || 'financeiro')} em ${dataBR(pg.em)}.${pg.motivo ? ' Motivo: ' + esc(pg.motivo) : ''}`}</p>
    ${fin ? `<label class="field" style="margin-top:10px"><span>Motivo, se for recusar (opcional)</span><input id="blMotivo" value=""></label>
      <div class="bar" style="margin:10px 0 0"><button class="btn sm" data-act="boleto-ok" ${pg.status === 'aprovado' ? 'disabled' : ''}>Aprovar boleto</button>
      <button class="btn danger sm" data-act="boleto-nao" ${pg.status === 'recusado' || p.envio !== 'aguardando' ? 'disabled' : ''}>Recusar boleto</button></div>`
    : dono && !repr && pg.status === 'recusado' ? `<div class="bar" style="margin:10px 0 0"><button class="btn sm" data-act="boleto-reabrir">Pedir nova análise</button><button class="btn ghost sm" data-act="boleto-para-pix">Trocar para PIX</button></div>` : ''}</div>`
  : `<div class="panel"><h2>Comprovante do PIX ${chip(PIX[p.pix.status])}</h2>
    ${comp ? `<ul class="files">${arqLi(comp.id)}</ul>` : `<p class="note" style="margin:0 0 8px">${p.pix.status === 'verificado' ? 'Pagamento conferido sem arquivo anexado.' : 'Nenhum comprovante enviado. Anexe a imagem ou o PDF do PIX deste pedido.'}</p>`}
    ${p.pix.status === 'recusado' && !fin ? '<p class="err" style="margin:8px 0 0">O comprovante foi recusado. Envie um novo para o pedido voltar à conferência.</p>' : ''}
    <div class="bar" style="margin:10px 0 0">${trocaComp ? `<label tabindex="0" class="btn ghost sm">${comp ? 'Substituir comprovante' : 'Anexar comprovante'}<input type="file" accept="image/*,application/pdf" hidden data-file="comp-pedido"></label>` : ''}
    ${fin ? `<button class="btn sm" data-act="pix-ok" ${p.pix.status === 'verificado' ? 'disabled' : ''}>Marcar como verificado</button><button class="btn danger sm" data-act="pix-nao" ${p.pix.status === 'sem' || p.pix.status === 'recusado' ? 'disabled' : ''}>Recusar comprovante</button>` : ''}</div>
    ${fin ? '' : '<p class="note" style="margin:8px 0 0">A conferência do PIX é feita pelo financeiro da JCN.</p>'}</div>`}
  <div class="panel"><h2>Etiquetas de envio (PDF) ${p.etiquetas.length ? chip([p.etiquetas.length + (p.etiquetas.length > 1 ? ' arquivos' : ' arquivo'), 'ok']) : chip(['Faltam as etiquetas', 'warn'])}</h2>
    ${p.etiquetas.length ? `<ul class="files">${p.etiquetas.map(id => arqLi(id, tiraEtq ? 'etq-rem' : '')).join('')}</ul>` : `<p class="note" style="margin:0 0 8px">${lj && adm ? 'A loja ainda não enviou as etiquetas deste pedido.' : 'Nenhuma etiqueta anexada. Envie o PDF de cada volume.'}</p>`}
    <p class="note" style="margin:8px 0 0">Este pedido tem ${unidades} ${unidades > 1 ? 'unidades' : 'unidade'}.</p>
    ${maisEtq ? `<div class="bar" style="margin:10px 0 0"><label tabindex="0" class="btn ghost sm">Anexar etiquetas em PDF<input type="file" accept="application/pdf" multiple hidden data-file="etq-pedido"></label></div>` : ''}</div>
  <div class="panel"><h2>Expedição</h2><ol class="steps">${et.map((s, i) => `<li class="${i < ix ? 'done' : i === ix ? 'now' : ''}">${ENVIO[s][0]}</li>`).join('')}</ol>
    ${adm ? `<div class="bar" style="margin:0"><button class="btn sm" data-act="envio" data-s="expedicao" ${pagoOk(p) && p.envio === 'aguardando' ? '' : 'disabled'}>Liberar para expedição</button>
      <button class="btn sm" data-act="envio" data-s="enviado" ${p.envio === 'expedicao' && p.etiquetas.length ? '' : 'disabled'}>Marcar como enviado</button></div>
      <p class="note" style="margin:8px 0 0">A expedição só é liberada com o ${bol ? 'boleto aprovado' : 'PIX verificado'}, e o envio só é marcado com uma etiqueta anexada.</p>` : ''}</div>
  ${admin ? `<div class="panel" id="painelCancelar"><h2>Cancelar ou apagar</h2>
    ${canc ? `<p class="note" style="margin:0 0 10px">Desfazendo o cancelamento, o pedido volta a valer, do jeito que estava.</p>
      <div class="bar" style="margin:0"><button class="btn sm" data-act="ped-descancelar">Desfazer cancelamento</button></div>`
    : `<label class="field"><span>Motivo do cancelamento (opcional)</span><input id="pcMotivo" maxlength="300" placeholder="ex.: cliente desistiu"></label>
      <div class="bar" style="margin:10px 0 0"><button class="btn danger sm" data-act="ped-cancelar" data-confirm="Confirmar cancelamento">Cancelar pedido</button></div>
      <p class="note" style="margin:8px 0 0">O pedido cancelado continua na lista, marcado, e sai das contas do financeiro. Dá para desfazer.</p>`}
    <div class="bar" style="margin:14px 0 0"><button class="btn danger sm" data-act="ped-apagar" data-confirm="Confirmar: apagar de vez">Apagar pedido</button></div>
    <p class="note" style="margin:8px 0 0">Apagar tira o pedido do sistema, com os itens, o comprovante e as etiquetas. Não tem volta.${/^Orçamento nº/.test(p.obs || '') ? ' O orçamento de onde ele veio volta para Em aberto.' : ''}</p></div>` : ''}
  <div class="foot"><button class="btn ghost" data-act="fechar">Fechar</button></div>`;
}

/* ---------- usuários ---------- */
function vUsuarios() {
  const eux = eu();
  return `<h1>Usuários</h1><p class="sub">Quem entra em cada portal. O perfil define o que a pessoa vê: administradores gerenciam tudo; vendedores fazem orçamentos e cuidam das contas de e-commerce deles; representantes fazem orçamentos, com os produtos e valores que você escolher; lojas veem só os próprios pedidos. Use Editar para mudar nome, e-mail, perfil, telefone ou senha.</p>
  ${ui.acesso && ui.acesso.usuario ? `<div class="acesso" role="status"><h2>Acesso de ${esc(ui.acesso.nome)}</h2>
    <p>Envie estes dados para a pessoa e peça que ela troque a senha no primeiro acesso (botão "Trocar senha"). A senha não aparece de novo depois que você sair desta tela.</p>
    <dl id="acDados"><div><dt>E-mail ou login</dt><dd>${esc(ui.acesso.login)}</dd></div><div><dt>Senha</dt><dd>${esc(ui.acesso.senha)}</dd></div></dl></div>` : ''}
  <div class="bar"><span class="grow"></span><button class="btn" data-act="user-novo">Novo usuário</button></div>
  <div class="tbl-wrap"><table class="tbl"><thead><tr><th>Nome</th><th>E-mail ou login</th><th>Perfil</th><th>Empresa</th><th>Ativo</th><th></th></tr></thead><tbody>
  ${state.usuarios.map(u => { const nl = u.papel === 'representante' ? Object.keys(u.liberados || {}).length : 0; return `<tr><td><b>${esc(u.nome)}</b>${u.contato ? `<br><span class="note">${esc(u.contato)}</span>` : ''}</td><td>${esc(u.papel === 'ecommerce' ? u.login : u.email || '')}</td>
    <td>${chip([PAPEIS[u.papel], u.papel === 'admin' ? 'info' : ''])}${u.papel === 'representante' ? `<br><span class="note">${nl ? nl + (nl > 1 ? ' produtos liberados' : ' produto liberado') : 'tabela inteira'}</span>` : ''}${u.podeEcom && podeTerEcom(u.papel) ? '<br><span class="note">usa a tabela E-commerce</span>' : ''}</td><td>${esc(u.empresa)}</td>
    <td><input type="checkbox" class="toggle" data-act="toggle-user" data-id="${esc(u.id)}" ${u.ativo ? 'checked' : ''} ${u.id === sessao ? 'disabled' : ''} aria-label="${esc(u.nome)} ativo"></td>
    <td><div class="bar" style="margin:0;flex-wrap:nowrap"><button class="btn ghost sm" data-act="user-editar" data-id="${esc(u.id)}" aria-label="Editar ${esc(u.nome)}">Editar</button>
    ${u.id === sessao ? '' : `<button class="btn ghost sm" data-act="user-senha" data-id="${esc(u.id)}" data-confirm="Confirmar: gerar senha nova">Nova senha</button>`}</div></td></tr>`; }).join('')}
  </tbody></table></div>
  <p class="note" style="margin:10px 0 0">As lojas de e-commerce são criadas em Contas e-commerce, com login, senha e produtos liberados. O Editar de uma loja abre a conta dela.</p>`;
}
const podeTerEcom = papel => papel === 'admin' || papel === 'vendedor';          // tabela E-commerce do orçamento (atualização 28)
// criar e editar um usuário da equipe; no representante, os produtos e valores dele (igual à conta de e-commerce)
function dUsuario(d) {
  const novo = !d.id, euMesmo = d.id === sessao, rep = d.papel === 'representante';
  return `<h2 class="dt">${novo ? 'Novo usuário' : 'Editar ' + esc(d.nome)}</h2>
  <div class="rows">
    <div class="grid2"><label class="field"><span>Nome</span><input id="nuNome" data-f="nome" value="${esc(d.nome)}"></label>
      <label class="field"><span>E-mail (é o login)</span><input id="nuEmail" type="email" data-f="email" autocapitalize="none" spellcheck="false" value="${esc(d.email)}"></label></div>
    <div class="grid2"><label class="field"><span>Perfil</span><select id="nuPapel" data-f="papel" data-chg="usr-papel" ${euMesmo ? 'disabled' : ''}>${Object.entries(PAPEIS).filter(([k]) => k !== 'ecommerce').map(([k, t]) => `<option value="${k}" ${k === d.papel ? 'selected' : ''}>${t}</option>`).join('')}</select></label>
      <label class="field"><span>Empresa</span><input id="nuEmp" data-f="empresa" value="${esc(d.empresa)}"></label></div>
    <div class="grid2"><label class="field"><span>Telefone ou WhatsApp</span><input id="nuContato" data-f="contato" inputmode="tel" value="${esc(d.contato)}"></label>
      <label class="field"><span>${novo ? 'Senha inicial' : 'Nova senha'}</span><input id="nuSenha" data-f="senhaNova" autocomplete="off" autocapitalize="none" spellcheck="false" value="${esc(d.senhaNova)}" placeholder="${novo ? 'mínimo de 8 caracteres' : 'em branco mantém a atual'}"></label></div>
    <div class="bar" style="margin:0"><button class="btn ghost sm" data-act="user-gerar">Gerar senha</button>
      <span class="note">${novo ? 'Você define a senha inicial e passa para a pessoa, que troca no primeiro acesso.' : euMesmo ? 'Esta é a sua conta: o perfil e o "ativo" não mudam por aqui.' : 'Trocando o e-mail, a pessoa passa a entrar com o e-mail novo.'}</span></div>
  </div>
  ${rep ? painelLiberados(d, 'rep') : ''}
  ${podeTerEcom(d.papel) ? `<label class="check"><input type="checkbox" id="nuEcom" data-f="podeEcom" ${d.podeEcom ? 'checked' : ''}>Pode usar E-commerce (tabela de preços)</label>` : ''}
  ${euMesmo ? '' : `<label class="check"><input type="checkbox" id="nuAtivo" data-f="ativo" ${d.ativo ? 'checked' : ''}>Usuário ativo (pode entrar no site)</label>`}
  <div class="foot"><button class="btn" data-act="user-add">${novo ? 'Criar usuário' : 'Salvar alterações'}</button><button class="btn ghost" data-act="fechar">Cancelar</button></div>`;
}

/* ---------- gaveta lateral e visualizador ---------- */
function renderDrawer() {
  const o = $('#overlay'), dr = ui.drawer, u = eu();
  if (!dr || (!u && !dr.pub)) { o.innerHTML = ''; return; }
  let html = '';
  if (dr.tipo === 'produto') html = dProduto(dr.draft);
  if (String(dr.tipo).startsWith('wz-')) html = wzDrawer(dr, u);
  if (dr.tipo === 'pedido') { const p = state.pedidos.find(x => x.id === dr.id); if (!p) return fecharDrawer(); html = dPedido(p, u); }
  if (dr.tipo === 'linha') html = dLinha(dr.draft);
  if (dr.tipo === 'conta') html = dConta(dr.draft);
  if (dr.tipo === 'usuario') html = dUsuario(dr.draft);
  if (dr.tipo === 'ficha') html = dFicha(dr, u);
  if (dr.tipo === 'sacola') html = dSacola();
  if (dr.tipo === 'senha') html = `<h2 class="dt">Trocar a minha senha</h2><div class="rows">
    <label class="field"><span>Senha nova</span><input id="msNova" type="password" autocomplete="new-password"></label>
    <label class="field"><span>Repita a senha nova</span><input id="msDeNovo" type="password" autocomplete="new-password"></label></div>
    <p class="err" role="alert" ${dr.erro ? '' : 'hidden'}>${esc(dr.erro || '')}</p>
    <div class="foot"><button class="btn" data-act="salvar-minha-senha">Trocar senha</button><button class="btn ghost" data-act="fechar">Cancelar</button></div>`;
  if (dr.tipo === 'pedido-site') { const p = (state.daqui || []).find(x => x.id === dr.id); if (!p) return fecharDrawer(); html = dPedidoSite(p, dr); }
  if (dr.tipo === 'meus-site') html = dMeusSite(dr);
  if (dr.tipo === 'meu-tg') html = u ? dMeuTG(dr, u) : '';
  if (dr.tipo === 'cand') { html = u ? dCand(dr, u) : ''; if (!html) return fecharDrawer(); }
  if (dr.tipo === 'gal-editar') { html = u ? dGalEditar(dr, u) : ''; if (!html) return fecharDrawer(); }
  if (dr.tipo === 'prospect') { html = u ? dProspect(dr, u) : ''; if (!html) return fecharDrawer(); }
  if (dr.tipo === 'orcamento') { html = u ? dOrcamento(dr, u) : ''; if (!html) return fecharDrawer(); }
  const sc = $('.drawer') ? $('.drawer').scrollTop : 0;
  o.innerHTML = `<div class="drawer-bg" data-act="fundo"><div class="drawer" role="dialog" aria-modal="true"><button class="x" data-act="fechar" aria-label="Fechar">×</button>${html}</div></div>`;
  $('.drawer').scrollTop = sc;
}
function fecharDrawer() { ui.drawer = null; $('#overlay').innerHTML = ''; }
function refresh() { renderApp(); renderDrawer(); }
function setPath(o, path, v) { const ks = path.split('.'); let t = o; for (let i = 0; i < ks.length - 1; i++) t = t[ks[i]]; t[ks[ks.length - 1]] = v; }
async function verArquivo(id) {
  const m = state.arquivos[id], f = await Files.get(id);
  if (!m || !f) return toast('Não foi possível abrir o arquivo agora. Tente de novo.');
  const v = document.createElement('div'); v.className = 'viewer';
  v.innerHTML = `<div class="vb"><b>${esc(m.nome)}</b><button class="btn sm" data-act="baixar-arq" data-id="${esc(id)}">Baixar</button><button class="btn ghost sm" style="color:#fff;border-color:#fff" data-act="fechar-viewer">Fechar</button></div>
    <div class="vc">${m.tipo.startsWith('image/') ? `<img src="${f.url}" alt="${esc(m.nome)}">` : `<iframe title="${esc(m.nome)}" src="${f.url}"></iframe>`}</div>`;
  document.body.appendChild(v);
}
async function baixarArquivo(id) {
  const m = state.arquivos[id], f = await Files.get(id);
  if (!m || !f) return toast('Não foi possível baixar o arquivo agora. Tente de novo.');
  { const a = document.createElement('a'); a.href = f.url; a.download = m.nome; document.body.appendChild(a); a.click(); a.remove(); }
}

/* ---------- ações ---------- */
function porNoPedido(id, q) {                                         // "Adicionar ao orçamento" do catálogo: entra no orçamento que está sendo montado
  const p = prod(id); if (!p) return;
  const d = ui.orcEd && !fechadoOrc(ui.orcEd) ? ui.orcEd : (ui.orcEd = novoOrcEd());
  d.itens = d.itens.filter(i => i.produto_id || (i.descricao || '').trim());
  const ja = d.itens.find(i => i.produto_id === id);
  if (ja) ja.quantidade = Math.min(9999, (+ja.quantidade || 0) + q); else d.itens.push({ produto_id: p.id, descricao: rotulo(p), codigo: p.codigo || '', quantidade: q, preco_unit: semTabela(d, 'oe') ? 0 : precoOrc(p, d, 'oe') });
}
// orçamento aberto na tabela E-commerce: produto de fora dela não entra pelo catálogo
const foraDoOrcEcom = ids => { const d = ui.orcEd; if (!d || fechadoOrc(d) || !ehEcom(d)) return ''; const p = ids.map(prod).find(x => x && !ecom()[x.id]); return p ? avisoForaEcom(rotulo(p)) : ''; };
const pedidoAberto = () => ui.drawer && state.pedidos.find(p => p.id === ui.drawer.id);
const acts = {
  'abrir-login': e => abrirApp(e.dataset.portal),
  'voltar-site': voltarSite,
  'portal': e => { ui.portal = e.dataset.portal; ui.erro = ''; renderApp(); },
  'entrar': async e => {
    const ident = $('#lgEmail').value.trim().toLowerCase(), senha = $('#lgSenha').value, pt = ui.portal, loja = pt === 'ecommerce';
    if (!ident) ui.erro = loja ? 'Informe o login da sua loja.' : 'Informe o e-mail da sua conta.';
    else if (!senha) ui.erro = 'Informe a senha.';
    else {
      const b = $('[data-act=entrar]'); if (b) { b.disabled = true; b.textContent = 'Entrando…'; }
      try { const u = await API.entrar(ident, senha, pt); ligarRelogio(); return entrarComo(u); }
      catch (err) { ui.erro = err.rede ? err.message : /Invalid login|invalid_credentials|invalid_grant/i.test(err.message + ' ' + err.code) ? (loja ? 'Login' : 'E-mail') + ' ou senha incorretos. Se você esqueceu a senha, peça uma nova à JCN.' : /confirm/i.test(err.message) ? 'Este acesso ainda não foi confirmado. Fale com a administração da JCN.' : err.message; }
    }
    renderApp(); const i = $('#lgEmail'); if (i) i.value = ident;
  },
  'sair': async () => { ui.carrinho = null; ui.checkout = null; ui.acesso = null; ui.pedido = null; fecharDrawer(); try { await API.sair(); } catch (e) { sessao = null; } renderApp(); },
  'minha-senha': () => { ui.drawer = { tipo: 'senha', erro: '' }; renderDrawer(); },
  'salvar-minha-senha': async () => {
    const a = $('#msNova').value, b = $('#msDeNovo').value;
    if (a.length < 8) { ui.drawer.erro = 'Use pelo menos 8 caracteres.'; return renderDrawer(); }
    if (a !== b) { ui.drawer.erro = 'As duas senhas não estão iguais.'; return renderDrawer(); }
    try { await SB.trocarSenha(a); fecharDrawer(); toast('Senha trocada.'); } catch (err) { ui.drawer.erro = msgErro(err); renderDrawer(); }
  },
  'nav': e => { ui.view = e.dataset.view; ui.ligTela = ''; ui.acesso = null; try { sessionStorage.setItem('jcn-tela', ui.view); } catch (err) { } renderApp(); scrollTo(0, 0); if (ui.view === 'ligacoes') irRetornos(); },
  'fechar': fecharDrawer,
  'fundo': (e, ev) => { if (ev.target === e) fecharDrawer(); },
  'fechar-viewer': () => { const v = $('.viewer'); if (v) v.remove(); },
  'ver-arq': e => verArquivo(e.dataset.id),
  'baixar-arq': e => baixarArquivo(e.dataset.id),
  // site
  'ver-modelo': e => irParaModelo(e.dataset.id),
  // produtos
  'so-sem-preco': e => { ui.soSemPreco = e.checked; renderApp(); },
  'toggle-prod': e => { prod(e.dataset.id).ativo = e.checked; salvar('catalogo'); },
  'novo-produto': () => { ui.drawer = { tipo: 'produto', draft: { id: 'p-' + uid(), cat: ui.filtroCat || 'colors', nome: '', codigo: '', cor: '', hex: '#233B72', slogan: '', historia: '', specs: (ui.filtroCat || 'colors') === 'colors' ? Object.entries(SPEC_COLORS) : [['', '']], mostrar_preco: false, ativo: true, fotos: [], preco: 0, grupo: '', grelha: '', sub: '', fornos: [], par: '' } }; renderDrawer(); },
  'editar-produto': e => { const p = prod(e.dataset.id), par = p.grupo ? state.catalogo.produtos.find(x => x.grupo === p.grupo && x.id !== p.id) : null; ui.drawer = { tipo: 'produto', draft: { ...JSON.parse(JSON.stringify(p)), par: par ? par.id : '' } }; renderDrawer(); },
  'forno-serve': e => { const d = ui.drawer.draft, l = new Set(d.fornos || []); if (e.checked) l.add(e.dataset.id); else l.delete(e.dataset.id);
    d.fornos = state.catalogo.produtos.filter(x => l.has(x.id)).map(x => x.id); const n = d.fornos.length; $('#pdFornosN').textContent = n ? n + (n > 1 ? ' fornos' : ' forno') : 'nenhum'; },
  'spec-add': () => { ui.drawer.draft.specs.push(['', '']); renderDrawer(); },
  'spec-rem': e => { ui.drawer.draft.specs.splice(+e.dataset.i, 1); renderDrawer(); },
  'foto-rem': e => { ui.drawer.draft.fotos.splice(+e.dataset.i, 1); renderDrawer(); },
  'salvar-produto': () => {
    const d = ui.drawer.draft; d.nome = d.nome.trim();
    if (!d.nome) return toast('Dê um nome ao produto antes de salvar.');
    d.specs = d.specs.filter(s => s[0].trim() || s[1].trim());
    const par = d.grelha && d.par ? prod(d.par) : null;
    if (par && par.grelha === d.grelha) return toast('Os dois códigos estão com a mesma grelha. O par precisa ser um de ferro fundido e um de aço carbono.');
    delete d.par;
    d.grupo = '';
    if (par) {                                                          // par novo: quem fazia par com um dos dois fica sozinho
      const g = 'g-' + (d.grelha === 'ferro' ? d.id : par.id), velho = par.grupo;
      state.catalogo.produtos.forEach(p => { if (p.grupo && (p.grupo === g || p.grupo === velho)) p.grupo = ''; });
      d.grupo = par.grupo = g;
    }
    d.fornos = d.cat === 'fornosavulsos' ? [] : (d.fornos || []);
    const i = state.catalogo.produtos.findIndex(p => p.id === d.id);
    if (i >= 0) state.catalogo.produtos[i] = d; else state.catalogo.produtos.push(d);
    if (d.grupo) state.catalogo.produtos.forEach(p => { if (p.grupo === d.grupo && p.id !== d.id) p.fornos = d.fornos.slice(); });   // as duas grelhas são o mesmo fogão: mesmos fornos
    const n = {}; state.catalogo.produtos.forEach(p => { if (p.grupo) n[p.grupo] = (n[p.grupo] || 0) + 1; });
    state.catalogo.produtos.forEach(p => { if (p.grupo && n[p.grupo] !== 2) p.grupo = ''; });        // grupo é sempre um par
    salvar('catalogo'); fecharDrawer(); renderApp(); toast('Produto salvo.');
  },
  'remover-produto': () => { const id = ui.drawer.draft.id; state.catalogo.produtos = state.catalogo.produtos.filter(p => p.id !== id);
    state.catalogo.produtos.forEach(p => { if ((p.fornos || []).includes(id)) p.fornos = p.fornos.filter(x => x !== id); }); salvar('catalogo'); fecharDrawer(); renderApp(); toast('Produto removido.'); },
  // categorias e conteúdo
  'toggle-cat': e => { cat(e.dataset.id).ativa = e.checked; salvar('catalogo'); },
  'cat-rem': e => { state.catalogo.categorias = state.catalogo.categorias.filter(c => c.id !== e.dataset.id); salvar('catalogo'); renderApp(); },
  'cat-add': () => { const n = $('#novaCat').value.trim(); if (!n) return toast('Escreva o nome da categoria.'); state.catalogo.categorias.push({ id: 'c-' + uid(), nome: n, ativa: true }); salvar('catalogo'); renderApp(); },
  'linha': e => irParaLinha(+e.dataset.i),
  'toggle-linha': e => { state.conteudo.linhas.find(l => l.id === e.dataset.id).ativo = e.checked; salvar('conteudo'); },
  'linha-sobe': e => { const a = state.conteudo.linhas, i = a.findIndex(l => l.id === e.dataset.id); if (i > 0) { [a[i - 1], a[i]] = [a[i], a[i - 1]]; salvar('conteudo'); renderApp(); } },
  'linha-desce': e => { const a = state.conteudo.linhas, i = a.findIndex(l => l.id === e.dataset.id); if (i >= 0 && i < a.length - 1) { [a[i + 1], a[i]] = [a[i], a[i + 1]]; salvar('conteudo'); renderApp(); } },
  'editar-linha': e => { ui.drawer = { tipo: 'linha', draft: JSON.parse(JSON.stringify(state.conteudo.linhas.find(l => l.id === e.dataset.id))) }; renderDrawer(); },
  'nova-linha': () => { ui.drawer = { tipo: 'linha', draft: { id: 'l-' + uid(), cat: state.catalogo.categorias[0].id, curto: '', titulo: '', texto: '', fatos: [['', ''], ['', ''], ['', '']], fotos: [], bancada: false, ativo: true } }; renderDrawer(); },
  'lfoto-rem': e => { ui.drawer.draft.fotos.splice(+e.dataset.i, 1); renderDrawer(); },
  'salvar-linha': () => {
    const d = ui.drawer.draft, a = state.conteudo.linhas; d.titulo = d.titulo.trim(); d.curto = d.curto.trim() || d.titulo;
    if (!d.titulo) return toast('Dê um título à linha antes de salvar.');
    while (d.fatos.length < 3) d.fatos.push(['', '']);
    const i = a.findIndex(l => l.id === d.id); if (i >= 0) a[i] = d; else a.push(d);
    salvar('conteudo'); fecharDrawer(); renderApp(); toast('Linha salva.');
  },
  'remover-linha': () => { const id = ui.drawer.draft.id; state.conteudo.linhas = state.conteudo.linhas.filter(l => l.id !== id); salvar('conteudo'); fecharDrawer(); renderApp(); toast('Linha removida.'); },
  'gal-rem': e => { state.conteudo.galeria.splice(+e.dataset.i, 1); salvar('conteudo'); renderApp(); },
  // preços por região (administração)
  'reg-add': () => { lerRegioes(); ui.regEd.push({ id: '', nome: '', pct: 0, ufs: '' }); ui.regAviso = ''; renderApp(); const ins = document.querySelectorAll('[data-reg=nome]'); if (ins.length) ins[ins.length - 1].focus(); },
  'reg-rem': e => { lerRegioes(); ui.regEd.splice(+e.dataset.i, 1); ui.regAviso = ''; renderApp(); },
  'reg-desfazer': () => { ui.regEd = null; ui.regAviso = ''; renderApp(); },
  'reg-salvar': async () => {
    if (eu().papel !== 'admin' || ui.ocupado) return; lerRegioes();
    const lista = ui.regEd.map(r => ({ id: r.id, nome: String(r.nome).trim(), pct: Math.round(parseFloat(String(r.pct).replace(',', '.')) * 100) / 100, ufs: [...new Set(String(r.ufs).toUpperCase().split(/[^A-Z]+/).filter(Boolean))] }));
    const visto = {}; let erro = '';
    for (const r of lista) {
      if (!r.nome) { erro = 'Dê um nome para cada região.'; break; }
      if (!isFinite(r.pct) || r.pct < -90 || r.pct > 500) { erro = `Confira a porcentagem de "${r.nome}".`; break; }
      const errada = r.ufs.find(u => !UFS.includes(u)); if (errada) { erro = `"${errada}" não é um estado. Use a sigla, como SP ou MG.`; break; }
      const dupla = r.ufs.find(u => visto[u]); if (dupla) { erro = `O estado ${dupla} está em "${visto[dupla]}" e em "${r.nome}". Deixe em uma só.`; break; }
      r.ufs.forEach(u => { visto[u] = r.nome; });
    }
    if (erro) { ui.regAviso = erro; return renderApp(); }
    ui.ocupado = true;
    try { await API.salvarRegioes(lista); ui.regEd = null; ui.regAviso = ''; renderApp(); toast('Regiões salvas. Os orçamentos novos já usam estes valores.'); }
    catch (err) { ui.regAviso = msgErro(err); renderApp(); } finally { ui.ocupado = false; }
  },
  // catálogo e pedido
  'add-ao-pedido': e => {
    if (!(prod(e.dataset.id).preco > 0)) return toast('Este produto ainda não tem preço na tabela.');
    const fe = foraDoOrcEcom([e.dataset.id]); if (fe) return toast(fe);
    porNoPedido(e.dataset.id, 1); renderApp(); toast(prod(e.dataset.id).nome + ' no orçamento. Abra Orçamentos para continuar.');
  },
  // ficha do produto e escolha da grelha
  'ficha': e => { ui.drawer = { tipo: 'ficha', ids: e.dataset.ids.split(','), ctx: e.dataset.ctx, pub: e.dataset.ctx === 'site', sel: null, forno: '', qtd: 1 }; renderDrawer(); },
  'ficha-forno': e => { ui.drawer.forno = e.value; renderDrawer(); const r = $('#ff-' + CSS.escape(e.value || 'nenhum')); if (r) r.focus(); },
  'ficha-sel': e => { ui.drawer.sel = e.value; renderDrawer(); const r = $('#fx-' + CSS.escape(e.value)); if (r) r.focus(); },
  'fq': e => { const d = ui.drawer; d.qtd = Math.min(999, Math.max(1, (d.qtd || 1) + (+e.dataset.d))); $('#fq').value = d.qtd; },
  'ficha-add': () => {
    const d = ui.drawer, u = eu(), o = fichaOpcoes(d, u).find(x => x.p.id === d.sel); if (!o || !(o.preco > 0)) return;
    const q = d.qtd || 1, nome = rotulo(o.p);
    const fo = d.forno ? fornosDe(o.p, d.ctx, u).find(f => f.p.id === d.forno) : null;       // um forno para cada fogão
    const itens = fo ? [o.p.id, fo.p.id] : [o.p.id];
    const fe = d.ctx !== 'loja' && d.ctx !== 'site' ? foraDoOrcEcom(itens) : ''; if (fe) return toast(fe);
    if (d.ctx === 'loja') { const c = carrinho(); itens.forEach(id => { c[id] = Math.min(999, (c[id] || 0) + q); }); guardarCarrinho(); }
    else if (d.ctx === 'site') { const c = sacola(); itens.forEach(id => { c[id] = Math.min(999, (c[id] || 0) + q); }); guardarSacola(); }
    else itens.forEach(id => porNoPedido(id, q));
    fecharDrawer(); if (d.ctx === 'site') renderVitrine(); else renderApp();
    toast(`${q} × ${nome}${fo ? ` + ${q} × ${fo.p.nome}` : ''} ${(ONDE[d.ctx] || ONDE.venda)[1]}.`);
  },
  'item-add': () => { ui.pedido.itens.push({ produto: '', qtd: 1 }); renderApp(); },
  'item-rem': e => { ui.pedido.itens.splice(+e.dataset.i, 1); renderApp(); },
  'comp-rem': () => { Files.remove(ui.pedido.comprovante); ui.pedido.comprovante = null; renderApp(); },
  'limpar-pedido': () => { ui.pedido = novoPedidoVazio(); renderApp(); },
  'lancar-pedido': async () => {
    const d = ui.pedido, u = eu(), itens = d.itens.filter(i => i.produto && i.qtd > 0);
    if (!d.cliente.nome.trim()) return toast('Informe o nome do cliente.');
    if (!itens.length) return toast('Escolha pelo menos um produto.');
    const sem = itens.map(i => prod(i.produto)).find(p => !(p.preco > 0));
    if (sem) return toast(`${rotulo(sem)} ainda não tem preço na tabela. Cadastre o preço em Produtos ou tire o item do pedido.`);
    const boleto = d.forma === 'boleto', dias = BOLETO_DIAS.filter(x => (d.dias || []).includes(x));
    if (boleto && !dias.length) return toast('Marque o vencimento de pelo menos uma parcela do boleto.');
    if (ui.ocupado) return; ui.ocupado = true;
    const bt = $('[data-act=lancar-pedido]'); if (bt) { bt.disabled = true; bt.textContent = 'Gravando…'; }
    try {
      const r = await API.lancarPedido({ origem: 'interno', cliente: { nome: d.cliente.nome.trim(), doc: d.cliente.doc.trim(), cidade: d.cliente.cidade.trim() }, obs: d.obs.trim(), forma: boleto ? 'boleto' : 'pix', dias,
        itens: itens.map(i => ({ produto: i.produto, qtd: +i.qtd, preco: prod(i.produto).preco })), comprovante: boleto ? null : d.comprovante });
      if (boleto && d.comprovante) Files.remove(d.comprovante);
      ui.pedido = null; ui.view = 'pedidos'; renderApp(); scrollTo(0, 0);
      toast('Pedido nº ' + r.numero + (boleto ? ' lançado. O boleto aguarda a aprovação do financeiro.' : r.falhas.length ? ' lançado, mas o comprovante não subiu. Abra o pedido e anexe de novo.' : ' lançado.'));
    } catch (err) { toast(msgErro(err)); if (bt) { bt.disabled = false; bt.textContent = 'Lançar pedido'; } }
    finally { ui.ocupado = false; }
  },
  'abrir-pedido': e => { ui.drawer = { tipo: 'pedido', id: e.dataset.id }; renderDrawer(); },
  // boleto parcelado
  'forma-pag': e => { ui.pedido.forma = e.value; renderApp(); const r = $(e.value === 'boleto' ? '#fpBoleto' : '#fpPix'); if (r) r.focus(); },
  'boleto-dia': e => { const d = ui.pedido, x = +e.dataset.d; d.dias = BOLETO_DIAS.filter(k => k === x ? e.checked : d.dias.includes(k)); renderApp(); const c = $('#bd-' + x); if (c) c.focus(); },
  'boleto-ok': () => { const p = pedidoAberto(); if (!p || !ehBoleto(p) || !ehFin(eu())) return; Object.assign(p.pagamento, { status: 'aprovado', por: sessao, em: hojeISO(), motivo: '' }); salvar('pedidos'); refresh(); toast('Boleto aprovado. O pedido já pode seguir para a expedição.'); },
  'boleto-nao': () => { const p = pedidoAberto(); if (!p || !ehBoleto(p) || !ehFin(eu()) || p.envio !== 'aguardando') return; Object.assign(p.pagamento, { status: 'recusado', por: sessao, em: hojeISO(), motivo: ($('#blMotivo') || {}).value || '', recebidas: [] }); salvar('pedidos'); refresh(); toast('Boleto recusado. O vendedor vê o motivo no pedido.'); },
  'boleto-reabrir': () => { const p = pedidoAberto(); if (!p || !ehBoleto(p) || p.pagamento.status !== 'recusado' || eu().papel === 'representante') return; p.pagamento.status = 'pendente'; salvar('pedidos'); refresh(); toast('Pedido enviado de novo para o financeiro.'); },
  'boleto-para-pix': () => { const p = pedidoAberto(); if (!p || !ehBoleto(p) || p.pagamento.status === 'aprovado' || eu().papel === 'representante') return; p.pagamento = { forma: 'pix' }; p.pix = { status: 'sem', arquivo: null }; salvar('pedidos'); refresh(); toast('Pagamento trocado para PIX. Anexe o comprovante.'); },
  'parc-rec': e => { const p = state.pedidos.find(x => x.id === e.dataset.id); if (!p || !ehBoleto(p) || p.pagamento.status !== 'aprovado' || !ehFin(eu())) return; const d = +e.dataset.d, r = new Set(p.pagamento.recebidas || []); if (e.checked) r.add(d); else r.delete(d); p.pagamento.recebidas = [...r]; salvar('pedidos'); refresh(); toast(e.checked ? `Parcela de ${d} ${d === 1 ? 'dia' : 'dias'} do pedido nº ${p.numero} marcada como recebida. Para desfazer, abra o pedido.` : 'Parcela voltou para em aberto.'); },
  'pix-ok': () => { const p = pedidoAberto(); p.pix.status = 'verificado'; p.pix.por = sessao; salvar('pedidos'); refresh(); toast('PIX marcado como verificado.'); },
  'pix-nao': () => { const p = pedidoAberto(); p.pix.status = 'recusado'; p.pix.por = sessao; if (p.envio === 'expedicao' && eu().papel === 'admin') p.envio = 'aguardando'; salvar('pedidos'); refresh(); toast('Comprovante recusado.'); },
  'etq-rem': e => { const p = pedidoAberto(); p.etiquetas = p.etiquetas.filter(x => x !== e.dataset.id); Files.remove(e.dataset.id); salvar('pedidos'); refresh(); },
  'envio': e => { const p = pedidoAberto(); p.envio = e.dataset.s; salvar('pedidos'); refresh(); toast(e.dataset.s === 'enviado' ? 'Pedido marcado como enviado.' : 'Pedido liberado para expedição.'); },
  // usuários
  'toggle-user': e => { const eux = eu(), x = user(e.dataset.id); if (!x || !(eux.papel === 'admin' || (eux.papel === 'rh_admin' && ehRH(x.papel)) || (eux.papel === 'vendedor' && x.papel === 'ecommerce' && x.vendedorResp === eux.id))) { e.checked = !e.checked; return; } x.ativo = e.checked; salvar('usuarios'); },
  'user-novo': () => { if (eu().papel !== 'admin') return; ui.acesso = null; ui.drawer = { tipo: 'usuario', desc: 0, draft: { id: '', nome: '', email: '', papel: 'vendedor', empresa: 'JCN Gourmet', contato: '', senhaNova: '', ativo: true, podeEcom: false, liberados: {} } }; renderDrawer(); },
  'user-editar': e => {
    const x = user(e.dataset.id); if (eu().papel !== 'admin' || !x) return;
    if (x.papel === 'ecommerce') return acts['editar-conta'](e);
    ui.acesso = null; ui.drawer = { tipo: 'usuario', desc: 0, draft: { id: x.id, nome: x.nome, email: x.email || '', papel: x.papel, empresa: x.empresa || '', contato: x.contato || '', senhaNova: '', ativo: !!x.ativo, podeEcom: !!x.podeEcom, liberados: { ...(x.liberados || {}) } } }; renderDrawer();
  },
  'user-gerar': () => { if (!ui.drawer || ui.drawer.tipo !== 'usuario') return; ui.drawer.draft.senhaNova = gerarSenha(); renderDrawer(); },
  'user-add': async () => {
    if (eu().papel !== 'admin' || ui.ocupado || !ui.drawer || ui.drawer.tipo !== 'usuario') return;
    const d = ui.drawer.draft, antigo = d.id ? user(d.id) : null, euMesmo = !!antigo && antigo.id === sessao;
    const nome = (d.nome || '').trim(), email = (d.email || '').trim().toLowerCase(), papel = euMesmo ? antigo.papel : d.papel, senha = d.senhaNova || '';
    if (!nome || !/^\S+@\S+\.\S+$/.test(email)) return toast('Informe nome e um e-mail válido.');
    if (!PAPEIS[papel] || papel === 'ecommerce') return toast('Escolha o perfil.');
    if (!antigo && senha.length < 8) return toast('Defina uma senha inicial com pelo menos 8 caracteres, ou use "Gerar senha".');
    if (antigo && senha && senha.length < 8) return toast('A senha nova precisa ter pelo menos 8 caracteres. Deixe em branco para manter a atual.');
    if (state.usuarios.some(u => u.id !== d.id && (u.email || '').toLowerCase() === email)) return toast('Já existe um usuário com este e-mail.');
    if (antigo && antigo.papel === 'vendedor' && papel !== 'vendedor' && lojas().some(l => l.vendedorResp === antigo.id)) return toast('Este vendedor tem contas de e-commerce. Passe as contas para outro vendedor, em Contas e-commerce, antes de mudar o perfil.');
    const liberados = {};
    if (papel === 'representante') for (const p of state.catalogo.produtos) {
      if (d.liberados[p.id] == null) continue;
      const v = dinheiro(d.liberados[p.id]);
      if (!(v > 0)) return toast('Informe o valor de ' + p.nome + ' para o representante, ou desmarque o produto.');
      liberados[p.id] = v;
    }
    const u = { nome, email, papel, empresa: (d.empresa || '').trim(), contato: (d.contato || '').trim(), ativo: euMesmo || !!d.ativo, podeEcom: podeTerEcom(papel) && !!d.podeEcom, liberados };
    ui.ocupado = true; const bt = $('[data-act=user-add]'); if (bt) { bt.disabled = true; bt.textContent = 'Gravando…'; }
    try { await API.salvarUsuario(u, senha, antigo); }
    catch (err) { ui.ocupado = false; if (bt) { bt.disabled = false; bt.textContent = antigo ? 'Salvar alterações' : 'Criar usuário'; } return toast(msgErro(err)); }
    ui.ocupado = false; ui.acesso = senha ? { nome, login: email, senha, usuario: true } : null;
    fecharDrawer(); renderApp(); scrollTo(0, 0);
    const nl = Object.keys(liberados).length;
    toast((antigo ? 'Alterações salvas.' : 'Usuário criado. Envie o e-mail e a senha para a pessoa.') + (papel === 'representante' ? nl ? ` O representante vê ${nl} ${nl > 1 ? 'produtos' : 'produto'}, pelos valores definidos.` : ' O representante usa a Tabela de preços inteira.' : ''));
  },
  // pedido: cancelar, desfazer e apagar (só a administração)
  'ped-cancelar': async () => {
    const p = pedidoAberto(); if (!p || eu().papel !== 'admin' || ui.ocupado) return;
    ui.ocupado = true;
    try { await API.cancelarPedido(p.id, (($('#pcMotivo') || {}).value || '').trim()); toast(`Pedido nº ${p.numero} cancelado.`); } catch (err) { toast(msgErro(err)); } finally { ui.ocupado = false; }
    refresh();
  },
  'ped-descancelar': async () => {
    const p = pedidoAberto(); if (!p || eu().papel !== 'admin' || ui.ocupado) return;
    ui.ocupado = true;
    try { await API.cancelarPedido(p.id, null); toast(`O pedido nº ${p.numero} voltou a valer.`); } catch (err) { toast(msgErro(err)); } finally { ui.ocupado = false; }
    refresh();
  },
  'ped-apagar': async () => {
    const p = pedidoAberto(); if (!p || eu().papel !== 'admin' || ui.ocupado) return;
    ui.ocupado = true;
    try { await API.apagarPedido(p.id); } catch (err) { ui.ocupado = false; return toast(msgErro(err)); }
    ui.ocupado = false; fecharDrawer(); renderApp(); toast(`Pedido nº ${p.numero} apagado.`);
  },
  'user-senha': async e => {
    const id = e.dataset.id, s = gerarSenha(), u = user(id); if (eu().papel !== 'admin' || !u) return;
    try { await API.definirSenha(id, s); ui.acesso = { nome: u.nome, login: u.papel === 'ecommerce' ? u.login : u.email, senha: s, usuario: true }; renderApp(); scrollTo(0, 0); toast('Senha nova definida.'); } catch (err) { toast(msgErro(err)); }
  }
};
const chgs = {
  'filtro-cat': e => { ui.filtroCat = e.value; renderApp(); },
  'filtro-ped': e => { ui.filtroPed = e.value; renderApp(); },
  'filtro-venda': e => { ui.catVenda = e.value; renderApp(); },
  'busca-prod': e => { ui.buscaProd = e.value; renderApp(); },
  'usr-papel': e => { if (!ui.drawer || ui.drawer.tipo !== 'usuario') return; ui.drawer.draft.papel = e.value; renderDrawer(); const x = $('#nuPapel'); if (x) x.focus(); },
  'cat-nome': e => { const c = cat(e.dataset.id), v = e.value.trim(); if (v) { c.nome = v; salvar('catalogo'); } else e.value = c.nome; },
  'conteudo': e => { state.conteudo[e.dataset.k] = e.value; salvar('conteudo'); },
  'item-prod': e => { ui.pedido.itens[+e.dataset.i].produto = e.value; renderApp(); },
  'item-qtd': e => { ui.pedido.itens[+e.dataset.i].qtd = Math.max(1, parseInt(e.value, 10) || 1); renderApp(); },
  'busca-venda': e => { ui.buscaVenda = e.value; renderApp(); },
  'reg-venda': e => { ui.regVenda = e.value; renderApp(); },
  'ficha-qtd': e => { ui.drawer.qtd = Math.min(999, Math.max(1, parseInt(e.value, 10) || 1)); e.value = ui.drawer.qtd; }
};
const ehPDF = f => f.type === 'application/pdf' || /\.pdf$/i.test(f.name || '');
const PDF_IMG = f => ehPDF(f) || f.type.startsWith('image/');
const uploads = {
  'foto-produto': async f => { const m = await Files.put(f, { imagem: true }); ui.drawer.draft.fotos.push('file:' + m.id); renderDrawer(); },
  'foto-linha': async f => { const m = await Files.put(f, { imagem: true }); ui.drawer.draft.fotos.push('file:' + m.id); renderDrawer(); },
  'foto-galeria': async f => { const m = await Files.put(f, { imagem: true }); state.conteudo.galeria.push('file:' + m.id); salvar('conteudo'); renderApp(); },
  'comp-novo': async f => { if (!PDF_IMG(f)) return toast('Envie o comprovante em imagem ou PDF.'); const m = await Files.put(f); ui.pedido.comprovante = m.id; renderApp(); },
  'comp-pedido': async f => { if (!PDF_IMG(f)) return toast('Envie o comprovante em imagem ou PDF.'); const m = await Files.put(f), p = pedidoAberto(); if (!p) return; if (p.pix.arquivo) Files.remove(p.pix.arquivo); p.pix = { status: 'analise', arquivo: m.id }; salvar('pedidos'); refresh(); toast('Comprovante enviado para conferência.'); },
  'etq-pedido': async f => { if (eu().papel === 'representante') return; if (!ehPDF(f)) return toast('A etiqueta precisa ser um arquivo PDF.'); const m = await Files.put(f), p = pedidoAberto(); if (!p) return; p.etiquetas.push(m.id); salvar('pedidos'); refresh(); toast('Etiqueta anexada.'); }
};

document.addEventListener('click', ev => {
  const j = ev.target.closest('a[data-jump]');
  if (j) { ev.preventDefault(); const st = $('.stage'); scrollTo({ top: st.offsetTop + (st.offsetHeight - innerHeight) * parseFloat(j.dataset.jump), behavior: 'auto' }); return; }
  const h = ev.target.closest('a[href^="#"]');
  if (h && h.getAttribute('href').length > 1) { const alvoEl = document.getElementById(h.getAttribute('href').slice(1)); if (alvoEl) { ev.preventDefault(); alvoEl.scrollIntoView(); } return; }
  const e = ev.target.closest('[data-act]'); if (!e || e.disabled) return;
  if (e.dataset.act === 'fundo' && ev.target !== e) return;
  if (e.dataset.confirm && !e.dataset.armado) { e.dataset.armado = '1'; e.textContent = e.dataset.confirm; return; }
  const fn = acts[e.dataset.act]; if (!fn) return;
  const rodar = () => { const r = fn(e, ev); if (r && r.catch) r.catch(() => toast('Não foi possível concluir. Tente de novo.')); };
  if (ocupados) quandoLivre().then(rodar); else rodar();          // se uma gravação está em curso, o clique espera por ela
});
document.addEventListener('change', ev => {
  const t = ev.target;
  if (t.matches('[data-file]')) {                                    // um arquivo por vez, em ordem (etiquetas aceitam vários)
    const fs = [...(t.files || [])], fn = uploads[t.dataset.file]; t.value = '';
    if (fs.length && fn) (async () => { for (const f of fs) { await quandoLivre(); await fn(f, t); } })().catch(err => toast(err && /imagem|10 MB/.test(err.message || '') ? err.message : 'Não foi possível ler o arquivo. Tente outro.'));
    return;
  }
  if (t.dataset.chg && chgs[t.dataset.chg]) { if (ocupados) quandoLivre().then(() => chgs[t.dataset.chg](t)); else chgs[t.dataset.chg](t); }
});
document.addEventListener('input', ev => {
  const t = ev.target;
  if (t.dataset.f && ui.drawer && ui.drawer.draft) setPath(ui.drawer.draft, t.dataset.f, t.type === 'checkbox' ? t.checked : 'num' in t.dataset ? (parseFloat(t.value) || 0) : t.value);
  if (t.dataset.p && ui.pedido) setPath(ui.pedido, t.dataset.p, t.value);
});
document.addEventListener('keydown', ev => {
  if (ev.key === 'Escape') { if ($('.viewer')) $('.viewer').remove(); else if (ui.drawer) fecharDrawer(); }
  if (ev.key === 'Enter' && ev.target.matches('#lgEmail,#lgSenha')) acts.entrar();
  if ((ev.key === 'Enter' || ev.key === ' ') && ev.target.matches('label.btn')) { ev.preventDefault(); const i = $('input[type=file]', ev.target); if (i) i.click(); }
});
// filtro de bocas e perfil no catálogo
Object.assign(acts, { 'cat-venda': e => { ui.catVenda = e.dataset.v; renderApp(); }, 'cat-prod': e => { ui.filtroCat = e.dataset.v; renderApp(); },
  'ff-prod': e => { ui.ffProd[e.dataset.k] = e.dataset.v; renderApp(); },
  'ff-venda': e => { const f = ui.ffVenda || (ui.ffVenda = { bocas: '', perfil: '' }); f[e.dataset.k] = e.dataset.v; renderApp(); } });

/* =====================================================================
   E-COMMERCE
   O administrador cria o login e a senha de cada loja e libera produtos
   e valores. A loja entra, monta o carrinho, paga por PIX e envia o
   comprovante e as etiquetas em PDF. O pedido cai em Pedidos do admin.
   A senha fica só no servidor de login (Supabase Auth), nunca no navegador. Em produção
   o login é do Supabase Auth e as regras estão no schema.sql.
   ===================================================================== */
const ALFA = 'abcdefghjkmnpqrstuvwxyz23456789';                       // sem 0/o, 1/l/i: fácil de ditar
function gerarSenha(n = 10) {
  const a = new Uint32Array(n);
  if (window.crypto && crypto.getRandomValues) crypto.getRandomValues(a); else for (let i = 0; i < n; i++) a[i] = Math.floor(Math.random() * 4294967296);
  return [...a].map(x => ALFA[x % ALFA.length]).join('');
}
const lojas = () => state.usuarios.filter(u => u.papel === 'ecommerce');
const dinheiro = n => Math.round(+((Number(n) || 0) * 100).toFixed(4)) / 100;   // 676,90 × 0,95 dá 643,0549999 na conta do computador: arredonda como no papel (643,06)
const vendaveis = () => state.catalogo.produtos.filter(p => p.ativo && !p.fora && (cat(p.cat) || {}).ativa);
/* o que a loja enxerga: só o que o administrador liberou, pelo valor que ele definiu */
function liberadosDe(u) { const l = u.liberados || {}; return vendaveis().filter(p => l[p.id] > 0).map(p => ({ p, preco: l[p.id] })); }
function carrinho() {
  const u = eu(); if (!u) return {};
  if (!ui.carrinho) { ui.carrinho = {}; try { ui.carrinho = JSON.parse(localStorage.getItem('jcn-carrinho-' + u.id)) || {}; } catch (e) { ui.carrinho = {}; } }
  return ui.carrinho;
}
function guardarCarrinho() { const u = eu(); try { localStorage.setItem('jcn-carrinho-' + u.id, JSON.stringify(ui.carrinho || {})); } catch (e) { } }
function itensCarrinho(u) { const c = carrinho(); return liberadosDe(u).filter(x => c[x.p.id] > 0).map(x => ({ ...x, qtd: c[x.p.id] })); }
function qtdCarrinho() { const u = eu(); return u && u.papel === 'ecommerce' ? itensCarrinho(u).reduce((s, i) => s + i.qtd, 0) : 0; }
const checkout = () => ui.checkout || (ui.checkout = { comprovante: null, etiquetas: [], obs: '' });
const fotoProd = (p, alt = '') => p.fotos[0] ? `<img loading="lazy" src="${src(p.fotos[0])}" alt="${esc(alt)}">` : '';

/* ---------- administrador: contas e-commerce ---------- */
// administrador cuida de todas as contas; o vendedor, só das lojas dele. Representante não mexe em contas.
const podeConta = (u, loja) => !!u && (u.papel === 'admin' || (u.papel === 'vendedor' && (!loja || loja.vendedorResp === u.id)));
function vLojas(eux) {
  const adm = eux.papel === 'admin', ls = lojas().filter(l => adm || l.vendedorResp === eux.id), px = state.conteudo.pix, ac = ui.acesso;
  return `<h1>${adm ? 'Contas e-commerce' : 'Minhas contas e-commerce'}</h1><p class="sub">${adm ? 'Crie o login e a senha de cada loja, diga de qual vendedor ela é e escolha quais produtos ela enxerga e por quanto.' : 'Crie o login e a senha das suas lojas e escolha quais produtos cada uma enxerga e por quanto. As lojas que você cria ficam no seu nome.'} A loja entra pela aba E-commerce, monta o carrinho e envia o comprovante do PIX e as etiquetas em PDF.</p>
  ${ac ? `<div class="acesso" role="status"><h2>Acesso de ${esc(ac.nome)}</h2>
    <p>Envie estes dados para a loja. A senha não aparece de novo depois que você sair desta tela; se precisar, defina outra em Editar.</p>
    <dl id="acDados"><div><dt>Login</dt><dd>${esc(ac.login)}</dd></div><div><dt>Senha</dt><dd>${esc(ac.senha)}</dd></div></dl>
    <button class="btn sm" data-act="copiar-acesso">Copiar login e senha</button></div>` : ''}
  <div class="bar"><span class="grow"></span><button class="btn" data-act="nova-conta">Criar conta</button></div>
  ${ls.length ? `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Loja</th><th>Login</th>${adm ? '<th>Vendedor</th>' : ''}<th class="num">Produtos liberados</th><th class="num">Pedidos</th><th>Ativa</th><th></th></tr></thead><tbody>
  ${ls.map(u => { const n = liberadosDe(u).length, np = state.pedidos.filter(p => p.vendedor === u.id).length; return `<tr>
    <td><b>${esc(u.nome)}</b><br><span class="note">${esc([u.cidade, u.contato].filter(Boolean).join(' · ')) || 'sem contato cadastrado'}</span></td>
    <td>${esc(u.login)}${u.senha ? '' : '<br><span class="note">demonstração, entra sem senha</span>'}</td>
    ${adm ? `<td>${u.vendedorResp && user(u.vendedorResp) ? esc(user(u.vendedorResp).nome) : '<span class="chip warn">definir</span>'}</td>` : ''}
    <td class="num">${n ? n : '<span class="chip warn">nenhum</span>'}</td><td class="num">${np}</td>
    <td><input type="checkbox" class="toggle" data-act="toggle-user" data-id="${esc(u.id)}" ${u.ativo ? 'checked' : ''} aria-label="${esc(u.nome)} ativa"></td>
    <td><button class="btn ghost sm" data-act="editar-conta" data-id="${esc(u.id)}">Editar</button></td></tr>`; }).join('')}
  </tbody></table></div>` : `<div class="empty">${adm ? 'Nenhuma conta de e-commerce.' : 'Você ainda não tem contas de e-commerce.'} Crie a primeira para liberar produtos e valores a uma loja.</div>`}
  ${!adm ? '' : `<div class="panel" style="margin-top:16px"><h2>PIX para recebimento</h2>
    <p class="note" style="margin:0 0 10px">Esta chave aparece no carrinho de todas as lojas, na hora de pagar.</p>
    <div class="grid3"><label class="field"><span>Chave PIX</span><input id="pxChave" data-chg="pix-cfg" data-k="chave" value="${esc(px.chave)}" placeholder="CNPJ, e-mail, telefone ou chave aleatória"></label>
      <label class="field"><span>Favorecido</span><input id="pxFav" data-chg="pix-cfg" data-k="favorecido" value="${esc(px.favorecido)}"></label>
      <label class="field"><span>Banco</span><input id="pxBanco" data-chg="pix-cfg" data-k="banco" value="${esc(px.banco)}"></label></div></div>`}`;
}
function precoBase(p) { return dinheiro((p.preco || 0) * (1 - (ui.drawer.desc || 0) / 100) * (1 + (ui.drawer.acr || 0) / 100)); }   // tabela JCN menos o desconto, mais o acréscimo
// "liberar" em lote só alcança o que já tem preço na tabela; o resto fica para definir à mão
function liberarLista(lista) {
  const d = ui.drawer.draft; let fora = 0;
  lista.forEach(p => { const v = precoBase(p); if (v > 0) d.liberados[p.id] = v; else if (d.liberados[p.id] == null) fora++; });
  renderDrawer();
  if (fora) toast(`${fora} ${fora > 1 ? 'produtos ficaram' : 'produto ficou'} de fora por não ter preço na tabela. Marque e digite o valor, ou cadastre o preço em Produtos.`);
}
// produtos e valores liberados: o mesmo quadro na conta de e-commerce e no representante
function painelLiberados(d, quem) {
  const rep = quem === 'rep', dr = ui.drawer, ps = vendaveis(), n = ps.filter(p => d.liberados[p.id] != null).length;
  const porCat = state.catalogo.categorias.map(c => [c, ps.filter(p => p.cat === c.id)]).filter(x => x[1].length);
  return `<div class="panel"><h2>Produtos e valores <span class="chip ${n ? 'ok' : rep ? '' : 'warn'}">${n ? n + ' de ' + ps.length + ' liberados' : rep ? 'tabela inteira' : '0 de ' + ps.length + ' liberados'}</span></h2>
    <p class="note" style="margin:0 0 10px">${rep ? 'Marque o que o representante pode vender e defina o valor de cada item. Ele vê só estes produtos, por estes valores, no catálogo e nos orçamentos; no orçamento pode cobrar mais do cliente, nunca menos. Sem nenhum produto marcado, ele usa a Tabela de preços inteira da JCN.' : 'Marque o que a loja pode comprar e defina o valor de cada item. O que não estiver marcado não aparece para ela.'} Nos fogões com duas grelhas, cada grelha é um código: libere uma ou as duas.</p>
    <div class="bar"><label class="field inl"><span>Desconto sobre a tabela JCN, em %</span><input id="ctDesc" class="inp" style="width:5.2rem" type="number" min="0" max="90" step="0.5" inputmode="decimal" data-chg="conta-desc" value="${esc(dr.desc)}"></label></div>
    <div class="bar"><label class="field inl"><span>Acréscimo sobre a tabela JCN, em %</span><input id="ctAcr" class="inp" style="width:5.2rem" type="number" min="0" max="300" step="0.5" inputmode="decimal" data-chg="conta-acr" value="${esc(dr.acr || 0)}"></label></div>
    <p class="note" style="margin:-4px 0 10px">O desconto e o acréscimo valem nos botões de liberar abaixo. Depois, cada valor pode ser ajustado à mão.</p>
    <div class="bar"><button class="btn ghost sm" data-act="lib-todos">Liberar todos pela tabela</button><button class="btn ghost sm" data-act="lib-colors">Só a Linha Colors</button><button class="btn ghost sm" data-act="lib-limpar">Limpar</button></div>
    ${(() => { const fg = ps.filter(p => d.liberados[p.id] != null && (p.fornos || []).length); return fg.length && !fg.some(p => p.fornos.some(id => d.liberados[id] != null))
      ? `<p class="note" id="avisoForno" style="margin:0 0 10px">${rep ? 'Este representante tem fogões que aceitam forno, mas nenhum forno avulso liberado, então ele não verá a opção de forno.' : 'Esta loja tem fogões que aceitam forno, mas nenhum forno avulso liberado, então ela não verá a opção de forno.'} Para oferecer, libere a categoria Fornos avulsos.</p>` : ''; })()}
    <div class="tbl-wrap"><table class="tbl lib" style="min-width:0"><thead><tr><th><span class="sr">Liberar</span></th><th>Produto</th><th class="num">Tabela JCN</th><th class="num">Valor para ${rep ? 'o representante' : 'a loja'} (R$)</th></tr></thead><tbody>
    ${porCat.map(([c, lista]) => `<tr class="grp"><th colspan="4" scope="colgroup"><span>${esc(c.nome)}</span><button class="btn ghost sm" data-act="lib-cat" data-id="${esc(c.id)}">Liberar a categoria</button></th></tr>` + lista.map(p => { const on = d.liberados[p.id] != null; return `<tr>
      <td><input type="checkbox" id="lb-${esc(p.id)}" data-act="lib" data-id="${esc(p.id)}" ${on ? 'checked' : ''} aria-label="Liberar ${esc(rotulo(p))}"></td>
      <td><label for="lb-${esc(p.id)}"><b>${esc(p.nome)}</b><br><span class="note">${p.grelha ? '' : `<i class="sw" style="background:${esc(p.hex)}"></i>`}${esc(detalhe(p))}${p.codigo ? ' · ' + esc(p.codigo) : ''}</span></label></td>
      <td class="num note">${precoTxt(p.preco)}</td>
      <td class="num"><input class="inp preco" id="pv-${esc(p.id)}" type="number" min="0" step="0.01" inputmode="decimal" aria-label="Valor de ${esc(rotulo(p))} para ${rep ? 'o representante' : 'a loja'}" data-f="liberados.${esc(p.id)}" data-num value="${on ? esc(d.liberados[p.id]) : ''}" ${on ? '' : 'disabled'}></td></tr>`; }).join('')).join('')}
    </tbody></table></div></div>`;
}
function dConta(d) {
  const nova = !user(d.id);
  return `<h2 class="dt">${nova ? 'Nova conta e-commerce' : 'Editar ' + esc(d.nome)}</h2>
  <div class="rows">
    <div class="grid2"><label class="field"><span>Nome da loja</span><input id="ctNome" data-f="nome" value="${esc(d.nome)}"></label><label class="field"><span>CNPJ ou CPF</span><input id="ctDoc" data-f="doc" inputmode="numeric" value="${esc(d.doc)}"></label></div>
    <div class="grid2"><label class="field"><span>Cidade e UF</span><input id="ctCidade" data-f="cidade" value="${esc(d.cidade)}"></label><label class="field"><span>Contato (responsável e telefone)</span><input id="ctContato" data-f="contato" value="${esc(d.contato)}"></label></div>
    ${eu().papel === 'vendedor' ? `<p class="note" id="ctVendFixo" style="margin:0">Vendedor desta loja: <b>${esc(eu().nome)}</b> (você). Os pedidos dela aparecem em Pedidos, e as vendas entram para você no Financeiro da JCN.</p>` : `<label class="field"><span>De qual vendedor é este e-commerce?</span><select id="ctVend" data-f="vendedorResp"><option value="">Escolha o vendedor</option>${vendedores().filter(v => v.ativo || v.id === d.vendedorResp).map(v => `<option value="${esc(v.id)}" ${v.id === d.vendedorResp ? 'selected' : ''}>${esc(v.nome)}${v.ativo ? '' : ' (inativo)'}</option>`).join('')}</select></label>
    <p class="note" style="margin:-2px 0 0">${vendedores().some(v => v.ativo) ? 'O vendedor acompanha os pedidos desta loja, e as vendas dela entram para ele no Financeiro.' : 'Ainda não há vendedor ativo. Cadastre um em Usuários antes de criar a conta.'}</p>`}
  </div>
  <div class="panel" style="margin-top:16px"><h2>Acesso</h2>
    <div class="grid2"><label class="field"><span>Login</span><input id="ctLogin" data-f="login" autocapitalize="none" spellcheck="false" value="${esc(d.login)}" placeholder="ex.: lojadaana"></label>
      <label class="field"><span>${nova || !d.senha ? 'Senha' : 'Nova senha'}</span><input id="ctSenha" data-f="senhaNova" autocomplete="off" autocapitalize="none" spellcheck="false" value="${esc(d.senhaNova)}" placeholder="${nova || !d.senha ? 'mínimo de 8 caracteres' : 'em branco mantém a atual'}"></label></div>
    <div class="bar" style="margin:10px 0 0"><button class="btn ghost sm" data-act="conta-gerar">Gerar senha</button>
      <span class="note">${!nova && !d.senha ? 'Conta de demonstração: sem senha ela entra direto. Ao definir uma senha, passa a exigi-la.' : 'Depois de salvar, a tela mostra o login e a senha para você enviar à loja.'}</span></div></div>
  ${painelLiberados(d, 'loja')}
  <label class="check"><input type="checkbox" id="ctAtivo" data-f="ativo" ${d.ativo ? 'checked' : ''}>Conta ativa (pode entrar e fazer pedidos)</label>
  <div class="foot"><button class="btn" data-act="salvar-conta">Salvar conta</button><button class="btn ghost" data-act="fechar">Cancelar</button></div>`;
}

/* ---------- loja: produtos liberados ---------- */
function vLoja(u) {
  const todos = liberadosDe(u), c = carrinho(), cats = [...new Set(todos.map(x => x.p.cat))], q = (ui.buscaLoja || '').trim().toLowerCase();
  if (!cats.includes(ui.catLoja)) ui.catLoja = '';
  const achados0 = todos.filter(x => (!ui.catLoja || x.p.cat === ui.catLoja) && (!q || (x.p.nome + ' ' + x.p.codigo + ' ' + detalhe(x.p)).toLowerCase().includes(q))), n = qtdCarrinho();
  const ffl = ui.ffLoja || (ui.ffLoja = { bocas: '', perfil: '' }), okF = new Set(filtrarFogao(achados0.map(x => x.p), ffl)), achados = achados0.filter(x => okF.has(x.p));
  const gs = new Set(achados.map(x => x.p.grupo).filter(Boolean)), lista = todos.filter(x => achados.includes(x) || gs.has(x.p.grupo));
  return `<h1>Produtos</h1><p class="sub">Produtos e valores liberados pela JCN Gourmet para ${esc(u.nome)}. Abra um produto para ver a ficha; nos fogões com duas grelhas, você escolhe entre ferro fundido e aço carbono, e pode incluir o forno, que é opcional.</p>
  ${cats.length > 1 ? chipsCats(cats.map(k => cat(k) || { id: k, nome: k }), ui.catLoja, 'cat-loja') : ''}
  ${chipsFogao(achados0.map(x => x.p), ffl, 'ff-loja')}
  ${todos.length ? `<div class="bar">
    ${todos.length > 12 ? `<label class="sr" for="bl">Buscar</label><input id="bl" class="inp" style="width:min(16rem,100%)" type="search" placeholder="Buscar por nome ou código" data-chg="busca-loja" value="${esc(ui.buscaLoja || '')}">` : ''}
    <span class="grow"></span><button class="btn" data-act="nav" data-view="carrinho">${n ? `Ver carrinho (${n})` : 'Carrinho vazio'}</button></div>
  ${lista.length ? `<div class="cards shop">${modelos(lista).map(g => { const { p, preco } = g[0], varias = g.length > 1, ids = g.map(x => x.p.id).join(','), no = g.reduce((s, x) => s + (c[x.p.id] || 0), 0), fo = fornosDe(p, 'loja', u).length;
    return `<div class="card">
    <button class="ph" data-act="ficha" data-ids="${esc(ids)}" data-ctx="loja" aria-label="Abrir ${esc(p.nome)}">${fotoDe(p, `${p.nome}, ${detalhe(p)}`)}</button>
    <h3>${esc(p.nome)}</h3><span class="note">${varias ? g.map(x => `${esc(GRELHAS[x.p.grelha])} ${esc(x.p.codigo)}`).join(' · ') : (p.grelha ? '' : `<i class="sw" style="background:${esc(p.hex)}"></i>`) + esc(detalhe(p)) + (p.codigo ? ', ' + esc(p.codigo) : '')}</span>
    <span class="price">${varias ? 'A partir de ' + brl(Math.min(...g.map(x => x.preco))) : brl(preco)}</span>
    ${fo ? '<span class="chip">Forno opcional</span>' : ''}
    ${varias || fo ? `<button class="btn sm" data-act="ficha" data-ids="${esc(ids)}" data-ctx="loja">${rotuloOpcoes(varias, fo)}</button>`
      : `<div class="buyrow"><div class="qty"><button data-act="q-menos" data-id="${esc(p.id)}" aria-label="Diminuir">−</button><input id="q-${esc(p.id)}" type="number" min="1" max="999" step="1" value="1" inputmode="numeric" aria-label="Quantidade de ${esc(p.nome)}"><button data-act="q-mais" data-id="${esc(p.id)}" aria-label="Aumentar">+</button></div>
      <button class="btn sm" data-act="add-carrinho" data-id="${esc(p.id)}">Adicionar</button></div>`}
    ${no ? `<span class="chip info">${no} no carrinho</span>` : ''}</div>`; }).join('')}</div>` : `<div class="empty">Nenhum produto com este filtro.</div>`}`
  : `<div class="empty">A JCN ainda não liberou produtos para esta conta. Fale com o seu contato comercial.</div>`}`;
}

/* ---------- loja: carrinho, PIX e etiquetas ---------- */
function vCarrinho(u) {
  const itens = itensCarrinho(u), co = checkout(), px = state.conteudo.pix;
  if (!itens.length) return `<h1>Carrinho</h1><p class="sub">Seu carrinho está vazio.</p>
    <div class="empty">Escolha os produtos liberados para a sua loja e adicione ao carrinho.<br><button class="btn" style="margin-top:12px" data-act="nav" data-view="loja">Ver produtos</button></div>`;
  const total = itens.reduce((s, i) => s + i.qtd * i.preco, 0), un = itens.reduce((s, i) => s + i.qtd, 0);
  const comp = co.comprovante && state.arquivos[co.comprovante], etq = co.etiquetas.filter(id => state.arquivos[id]);
  return `<h1>Carrinho</h1><p class="sub">Confira os itens, pague por PIX, anexe o comprovante e as etiquetas e envie o pedido para a JCN.</p>
  <div class="panel"><h2>Itens</h2>
    <ul class="cart">
    ${itens.map(({ p, preco, qtd }) => `<li><div class="thumb">${fotoProd(p)}</div>
      <div class="ci"><b>${esc(p.nome)}</b><span class="note">${esc(detalhe(p))}${p.codigo ? ', ' + esc(p.codigo) : ''}</span><span class="note">${brl(preco)} cada</span></div>
      <label class="cq"><span class="sr">Quantidade de ${esc(p.nome)}</span><input class="inp qtd" id="cq-${esc(p.id)}" type="number" min="1" max="999" step="1" inputmode="numeric" data-chg="cart-qtd" data-id="${esc(p.id)}" value="${qtd}"></label>
      <b class="cs">${brl(preco * qtd)}</b>
      <button class="btn ghost sm cx" data-act="cart-rem" data-id="${esc(p.id)}" aria-label="Tirar ${esc(p.nome)} do carrinho">×</button></li>`).join('')}
    </ul>
    <p class="cart-total">${un} ${un > 1 ? 'unidades' : 'unidade'} <b>Total ${brl(total)}</b></p>
    <button class="btn ghost sm" data-act="nav" data-view="loja">Adicionar mais produtos</button></div>
  <div class="panel"><h2>Pagamento por PIX</h2>
    ${px.chave ? `<dl class="pixbox"><div><dt>Chave PIX</dt><dd id="pixChave">${esc(px.chave)}</dd></div>${px.favorecido ? `<div><dt>Favorecido</dt><dd>${esc(px.favorecido)}</dd></div>` : ''}${px.banco ? `<div><dt>Banco</dt><dd>${esc(px.banco)}</dd></div>` : ''}<div><dt>Valor</dt><dd>${brl(total)}</dd></div></dl>
      <button class="btn ghost sm" data-act="copiar-pix">Copiar chave</button>`
    : `<p class="note" style="margin:0">A JCN ainda não cadastrou a chave PIX aqui. Peça a chave ao seu contato comercial, pague ${brl(total)} e anexe o comprovante abaixo.</p>`}
    <h3 class="sub3">Comprovante</h3>
    ${comp ? `<ul class="files">${arqLi(comp.id, 'comp-loja-rem')}</ul>` : `<p class="note" style="margin:0 0 8px">Imagem ou PDF do comprovante do PIX. Sem ele o pedido não é enviado.</p>
    <label tabindex="0" class="btn ghost sm">Anexar comprovante<input type="file" accept="image/*,application/pdf" hidden data-file="comp-loja"></label>`}</div>
  <div class="panel"><h2>Etiquetas de envio (PDF) ${etq.length ? chip([etq.length + (etq.length > 1 ? ' arquivos' : ' arquivo'), 'ok']) : ''}</h2>
    <p class="note" style="margin:0 0 8px">Envie o PDF da etiqueta de cada volume. Este pedido tem ${un} ${un > 1 ? 'unidades' : 'unidade'}. Sem etiqueta o pedido não sai para expedição; se ainda não tiver todas, anexe depois em Meus pedidos.</p>
    ${etq.length ? `<ul class="files" style="margin-bottom:10px">${etq.map(id => arqLi(id, 'etq-loja-rem')).join('')}</ul>` : ''}
    <label tabindex="0" class="btn ghost sm">${etq.length ? 'Anexar mais etiquetas' : 'Anexar etiquetas em PDF'}<input type="file" accept="application/pdf" multiple hidden data-file="etq-loja"></label></div>
  <label class="field"><span>Observações para a JCN</span><textarea id="coObs" data-chg="co-obs">${esc(co.obs)}</textarea></label>
  <div class="bar" style="margin-top:14px"><button class="btn" data-act="enviar-pedido-loja">Enviar pedido</button><button class="btn ghost" data-act="cart-limpar" data-confirm="Confirmar: esvaziar">Esvaziar carrinho</button></div>`;
}

async function copiar(texto, alvo, ok) {
  try { await navigator.clipboard.writeText(texto); toast(ok); }
  catch (e) {                                                         // sem permissão de área de transferência: deixa o texto selecionado
    const el = alvo && $(alvo); if (el) { const r = document.createRange(); r.selectNodeContents(el); const s = getSelection(); s.removeAllRanges(); s.addRange(r); }
    toast('Não foi possível copiar sozinho. O texto ficou selecionado: copie com Ctrl+C.');
  }
}

Object.assign(acts, {
  // administrador
  'nova-conta': () => { if (!podeConta(eu())) return; ui.acesso = null; ui.drawer = { tipo: 'conta', desc: 0, draft: { id: 'u-' + uid(), nome: '', doc: '', cidade: '', contato: '', vendedorResp: '', login: '', senhaNova: gerarSenha(), liberados: {}, ativo: true } }; renderDrawer(); },
  'editar-conta': e => { const u = user(e.dataset.id); if (!u || !podeConta(eu(), u)) return; ui.drawer = { tipo: 'conta', desc: 0, draft: { doc: '', cidade: '', contato: '', vendedorResp: '', ...JSON.parse(JSON.stringify(u)), senhaNova: '' } }; renderDrawer(); },
  'conta-gerar': () => { ui.drawer.draft.senhaNova = gerarSenha(); renderDrawer(); },
  'lib': e => { const d = ui.drawer.draft; if (e.checked) d.liberados[e.dataset.id] = precoBase(prod(e.dataset.id)); else delete d.liberados[e.dataset.id]; renderDrawer(); },
  'lib-todos': () => liberarLista(vendaveis()),
  'lib-colors': () => liberarLista(vendaveis().filter(p => p.cat === 'colors')),
  'lib-cat': e => liberarLista(vendaveis().filter(p => p.cat === e.dataset.id)),
  'lib-limpar': () => { ui.drawer.draft.liberados = {}; renderDrawer(); },
  'salvar-conta': async () => {
    const d = ui.drawer.draft, antigo = user(d.id), quem = eu();
    if (!podeConta(quem, antigo)) return toast('Você só altera as contas de e-commerce que são suas.');
    if (quem.papel === 'vendedor') d.vendedorResp = quem.id;            // loja criada pelo vendedor fica no nome dele
    const nome = (d.nome || '').trim(), login = (d.login || '').trim().toLowerCase(), senha = d.senhaNova || '';
    if (!nome) return toast('Informe o nome da loja.');
    if (!/^[a-z0-9]+([._-][a-z0-9]+)*$/.test(login) || login.length < 3 || login.length > 30) return toast('O login precisa ter de 3 a 30 caracteres: letras minúsculas e números, podendo ter ponto, hífen ou sublinhado no meio.');
    if (state.usuarios.some(u => u.id !== d.id && ((u.login || '') === login || (u.email || '').toLowerCase() === login))) return toast('Já existe uma conta com este login. Escolha outro.');
    const resp = user(d.vendedorResp);
    if (!resp || resp.papel !== 'vendedor') { const s = $('#ctVend'); if (s) s.focus(); return toast('Escolha de qual vendedor é este e-commerce.'); }
    if (!antigo && !senha) return toast('Defina a senha da loja ou use "Gerar senha".');
    if (senha && senha.length < 8) return toast('A senha precisa ter pelo menos 8 caracteres.');
    const liberados = {};
    for (const p of state.catalogo.produtos) {
      if (d.liberados[p.id] == null) continue;
      const v = dinheiro(d.liberados[p.id]);
      if (!(v > 0)) return toast('Informe o valor de ' + p.nome + ' para a loja, ou desmarque o produto.');
      liberados[p.id] = v;
    }
    const u = { id: d.id, nome, empresa: nome, email: '', login, papel: 'ecommerce', doc: (d.doc || '').trim(), cidade: (d.cidade || '').trim(), contato: (d.contato || '').trim(), vendedorResp: resp.id, ativo: !!d.ativo, liberados };
    if (ui.ocupado) return; ui.ocupado = true;
    const bt = $('[data-act=salvar-conta]'); if (bt) { bt.disabled = true; bt.textContent = 'Gravando…'; }
    try { await API.salvarLoja(u, senha, antigo); }
    catch (err) { ui.ocupado = false; if (bt) { bt.disabled = false; bt.textContent = 'Salvar conta'; } return toast(msgErro(err)); }
    ui.ocupado = false; ui.acesso = senha ? { nome, login, senha } : null;
    fecharDrawer(); renderApp(); scrollTo(0, 0);
    toast(Object.keys(liberados).length ? 'Conta salva.' : 'Conta salva sem produtos liberados: a loja ainda não vê nada.');
  },
  'copiar-acesso': () => { const a = ui.acesso; if (a) return copiar(`Área do E-commerce JCN Gourmet\nLogin: ${a.login}\nSenha: ${a.senha}`, '#acDados', 'Login e senha copiados.'); },
  // loja
  'q-menos': e => { const i = $('#q-' + e.dataset.id); i.value = Math.max(1, (parseInt(i.value, 10) || 1) - 1); },
  'q-mais': e => { const i = $('#q-' + e.dataset.id); i.value = Math.min(999, (parseInt(i.value, 10) || 0) + 1); },
  'add-carrinho': e => {
    const u = eu(), x = liberadosDe(u).find(l => l.p.id === e.dataset.id); if (!x) return toast('Este produto não está mais disponível para a sua conta.');
    const c = carrinho(), q = Math.min(999, Math.max(1, parseInt($('#q-' + e.dataset.id).value, 10) || 1));
    c[x.p.id] = Math.min(999, (c[x.p.id] || 0) + q); guardarCarrinho(); renderApp(); toast(`${q} × ${rotulo(x.p)} no carrinho.`);
  },
  'cart-rem': e => { delete carrinho()[e.dataset.id]; guardarCarrinho(); renderApp(); },
  'cart-limpar': () => { ui.carrinho = {}; guardarCarrinho(); renderApp(); },
  'comp-loja-rem': () => { const co = checkout(); Files.remove(co.comprovante); co.comprovante = null; renderApp(); },
  'etq-loja-rem': e => { const co = checkout(); co.etiquetas = co.etiquetas.filter(x => x !== e.dataset.id); Files.remove(e.dataset.id); renderApp(); },
  'copiar-pix': () => copiar(state.conteudo.pix.chave, '#pixChave', 'Chave PIX copiada.'),
  'enviar-pedido-loja': async () => {
    const u = eu(), itens = itensCarrinho(u), co = checkout();
    if (!itens.length) return toast('O carrinho está vazio.');
    if (!co.comprovante || !state.arquivos[co.comprovante]) return toast('Anexe o comprovante do PIX para enviar o pedido.');
    if (ui.ocupado) return; ui.ocupado = true;
    const bt = $('[data-act=enviar-pedido-loja]'); if (bt) { bt.disabled = true; bt.textContent = 'Enviando…'; }
    const etiquetas = co.etiquetas.filter(id => state.arquivos[id]);
    try {
      const r = await API.lancarPedido({ origem: 'ecommerce', cliente: { nome: u.nome, doc: u.doc || '', cidade: u.cidade || '' }, obs: co.obs || '', forma: 'pix',
        itens: itens.map(({ p, preco, qtd }) => ({ produto: p.id, qtd, preco })), comprovante: co.comprovante, etiquetas });
      ui.carrinho = {}; guardarCarrinho(); ui.checkout = null; ui.view = 'pedidos'; renderApp(); scrollTo(0, 0);
      toast(`Pedido nº ${r.numero} enviado. ${r.falhas.length ? 'Um dos arquivos não subiu: abra o pedido e anexe de novo.' : etiquetas.length ? 'A JCN vai conferir o PIX.' : 'Falta anexar as etiquetas.'}`);
    } catch (err) { toast(msgErro(err)); if (bt) { bt.disabled = false; bt.textContent = 'Enviar pedido'; } }
    finally { ui.ocupado = false; }
  }
});
Object.assign(chgs, {
  'pix-cfg': e => { if (eu().papel !== 'admin') return; state.conteudo.pix[e.dataset.k] = e.value.trim(); salvar('conteudo'); },
  'conta-desc': e => { ui.drawer.desc = Math.min(90, Math.max(0, parseFloat(e.value) || 0)); },
  'conta-acr': e => { ui.drawer.acr = Math.min(300, Math.max(0, parseFloat(e.value) || 0)); },
  'filtro-loja': e => { ui.catLoja = e.value; renderApp(); },
  'busca-loja': e => { ui.buscaLoja = e.value; renderApp(); },
  'cart-qtd': e => { carrinho()[e.dataset.id] = Math.min(999, Math.max(1, parseInt(e.value, 10) || 1)); guardarCarrinho(); renderApp(); },
  'co-obs': e => { checkout().obs = e.value; }
});
Object.assign(uploads, {
  'comp-loja': async f => { if (!PDF_IMG(f)) return toast('Envie o comprovante em imagem ou PDF.'); const m = await Files.put(f); checkout().comprovante = m.id; renderApp(); toast('Comprovante anexado.'); },
  'etq-loja': async f => { if (!ehPDF(f)) return toast(`${f.name || 'O arquivo'} não é PDF. As etiquetas precisam ser PDF.`); const m = await Files.put(f); checkout().etiquetas.push(m.id); renderApp(); }
});
Object.assign(acts, { 'cat-loja': e => { ui.catLoja = e.dataset.v; renderApp(); }, 'ff-loja': e => { ui.ffLoja[e.dataset.k] = e.dataset.v; renderApp(); } });

/* ---------- Loja do site: consumidor final, sem login ----------
   Fica no fim da página inicial. Preço = tabela JCN + acréscimo (precoSite). A grelha é obrigatória e o forno é
   opcional, na mesma ficha do portal. O pedido entra em Pedidos com origem "site", para a JCN conferir o PIX. */
const LS_SACOLA = 'jcn-sacola-site';
const UFS = 'AC AL AP AM BA CE DF ES GO MA MT MS MG PA PB PR PE PI RJ RN RS RO RR SC SP SE TO'.split(' ');
const lojaCfg = () => state.conteudo.loja || { ativa: true, acrescimo: 20 };
const naVitrine = () => state.pronto ? vendaveis().filter(p => precoSite(p) > 0) : [];
const soDig = s => String(s || '').replace(/\D/g, '');
function sacola() { if (!ui.sacola) { ui.sacola = {}; try { ui.sacola = JSON.parse(localStorage.getItem(LS_SACOLA)) || {}; } catch (e) { ui.sacola = {}; } } return ui.sacola; }
function guardarSacola() { const s = sacola(); Object.keys(s).forEach(k => { if (!(s[k] > 0)) delete s[k]; }); try { localStorage.setItem(LS_SACOLA, JSON.stringify(s)); } catch (e) { } }
function itensSacola() { const s = sacola(); return naVitrine().filter(p => s[p.id] > 0).map(p => ({ p, preco: precoSite(p), qtd: s[p.id] })); }
const qtdSacola = () => itensSacola().reduce((n, i) => n + i.qtd, 0);
function compra() { return ui.compra || (ui.compra = { nome: '', doc: '', fone: '', email: '', cep: '', rua: '', numero: '', compl: '', bairro: '', cidade: '', uf: 'SP', obs: '', comprovante: null }); }
// pedidos feitos neste aparelho (anotados no navegador); o andamento vem do servidor
function meusSite() { return (state.daqui || []).slice(); }
const notaDoSite = numero => lerPedidosDoSite().find(n => n.numero === numero);
const enderecoTxt = e => e ? `${e.rua}, ${e.numero}${e.compl ? ', ' + e.compl : ''}${e.bairro ? ' — ' + e.bairro : ''}. ${e.cidade}, ${e.uf}. CEP ${e.cep}` : '';

function renderVitrine() {
  const sec = $('#loja'); if (!sec) return;
  if ($('#site').hidden) { $('#vitrine').innerHTML = ''; return; }
  const cfg = lojaCfg(); sec.hidden = !cfg.ativa; if (!cfg.ativa) return;
  const foco = document.activeElement; if (foco && foco.id === 'vitBusca' && $('#vitrine').firstChild) return;     // não atrapalha quem está digitando a busca
  const todos = naVitrine(), cats = state.catalogo.categorias.filter(c => c.ativa && todos.some(p => p.cat === c.id));
  if (!cats.some(c => c.id === ui.catSite)) ui.catSite = cats[0] ? cats[0].id : '';
  const q = ui.buscaSite.trim().toLowerCase(), s = sacola(), n = qtdSacola(), meus = meusSite().length;
  const achados0 = todos.filter(p => q ? (p.nome + ' ' + p.codigo + ' ' + detalhe(p)).toLowerCase().includes(q) : p.cat === ui.catSite);   // a busca olha a loja inteira
  const ffs = ui.ffSite || (ui.ffSite = { bocas: '', perfil: '' }), achados = filtrarFogao(achados0, ffs);
  const gs = new Set(achados.map(p => p.grupo).filter(Boolean)), lista = todos.filter(p => achados.includes(p) || gs.has(p.grupo));
  const ms = modelos(lista); let sub = '';
  $('#vitrine').innerHTML = `
  <div class="vit-bar">
    <nav class="vit-cats" aria-label="Categorias da loja">${cats.map(c => `<button data-act="vit-cat" data-id="${esc(c.id)}" aria-current="${!q && c.id === ui.catSite}">${esc(c.nome)}</button>`).join('')}</nav>
    <div class="vit-acoes"><label class="sr" for="vitBusca">Buscar na loja</label><input id="vitBusca" class="inp" type="search" placeholder="Buscar produto" data-chg="vit-busca" value="${esc(ui.buscaSite)}">
      ${meus ? `<button class="btn ghost" data-act="meus-site">Meus pedidos</button>` : `<button class="btn ghost" data-act="meus-site">Acompanhar pedido</button>`}
      <button class="btn" data-act="sacola" id="vitSacola">Sacola${n ? ` <span class="badge">${n}</span>` : ''}</button></div>
  </div>
  ${chipsFogao(achados0, ffs, 'vit-ff')}
  ${q ? `<p class="note vit-res">${ms.length} ${ms.length === 1 ? 'produto encontrado' : 'produtos encontrados'} para "${esc(ui.buscaSite.trim())}". <button class="lnk" data-act="vit-limpar">Limpar a busca</button></p>` : ''}
  ${ms.length ? `<div class="cards shop vit-cards">${ms.map(g => { const p = g[0], varias = g.length > 1, ids = g.map(x => x.id).join(','), fo = fornosDe(p, 'site').length, no = g.reduce((t, x) => t + (s[x.id] || 0), 0);
    let titulo = ''; if (!q && (p.sub || '') !== sub) { sub = p.sub || ''; if (sub) titulo = `<h3 class="subh">${esc(sub)}</h3>`; }
    return titulo + `<article class="card">
      <button class="ph" data-act="ficha" data-ids="${esc(ids)}" data-ctx="site" aria-label="Ver ${esc(p.nome)}">${fotoDe(p, p.nome)}</button>
      <h3><button class="nome" data-act="ficha" data-ids="${esc(ids)}" data-ctx="site">${esc(p.nome)}</button></h3>
      <span class="note">${varias ? 'Grelha de ferro fundido ou de aço carbono' : (p.grelha ? '' : `<i class="sw" style="background:${esc(p.hex)}"></i>`) + esc(detalhe(p))}</span>
      <span class="price">${varias ? 'A partir de ' + brl(Math.min(...g.map(precoSite))) : brl(precoSite(p))}</span>
      ${fo ? '<span class="chip">Forno opcional</span>' : ''}
      ${varias || fo || ehFogao(p) ? `<button class="btn sm" data-act="ficha" data-ids="${esc(ids)}" data-ctx="site">${varias ? (fo ? 'Escolher grelha e forno' : 'Escolher a grelha') : fo ? 'Comprar, com ou sem forno' : 'Ver opções e comprar'}</button>`
                     : `<button class="btn sm" data-act="sacola-add" data-id="${esc(p.id)}">Adicionar à sacola</button>`}
      ${no ? `<span class="chip info">${no} na sacola</span>` : ''}</article>`; }).join('')}</div>`
  : `<div class="empty">${q ? 'Nenhum produto com esse nome ou código.' : 'Nenhum produto disponível nesta categoria.'}</div>`}
  <p class="note vit-pe">Preços para o consumidor final, com pagamento por PIX. O frete não está incluído: a JCN confirma valor e prazo com você antes do envio. Já comprou? <button class="lnk" data-act="meus-site">Acompanhar pedido</button></p>`;
}

/* ---------- sacola e fechamento ---------- */
function dSacola() {
  const itens = itensSacola(), c = compra(), px = state.conteudo.pix;
  if (!itens.length) return `<h2 class="dt">Sua sacola</h2><div class="empty">A sacola está vazia.<br><button class="btn" style="margin-top:12px" data-act="fechar">Ver os produtos</button></div>`;
  const total = itens.reduce((t, i) => t + i.qtd * i.preco, 0), un = itens.reduce((t, i) => t + i.qtd, 0), comp = c.comprovante && state.arquivos[c.comprovante];
  const campo = (k, t, extra = '') => `<label class="field"><span>${t}</span><input id="cp-${k}" data-c="${k}" value="${esc(c[k])}" ${extra}></label>`;
  return `<h2 class="dt">Sua sacola</h2>
  <div class="panel"><h2>Itens</h2>
    <ul class="cart">${itens.map(({ p, preco, qtd }) => `<li><div class="thumb">${fotoProd(p)}</div>
      <div class="ci"><b>${esc(p.nome)}</b><span class="note">${esc(detalhe(p))}${p.codigo ? ', ' + esc(p.codigo) : ''}</span><span class="note">${brl(preco)} cada</span></div>
      <label class="cq"><span class="sr">Quantidade de ${esc(p.nome)}</span><input class="inp qtd" id="sq-${esc(p.id)}" type="number" min="1" max="999" step="1" inputmode="numeric" data-chg="sac-qtd" data-id="${esc(p.id)}" value="${qtd}"></label>
      <b class="cs">${brl(preco * qtd)}</b>
      <button class="btn ghost sm cx" data-act="sac-rem" data-id="${esc(p.id)}" aria-label="Tirar ${esc(p.nome)} da sacola">×</button></li>`).join('')}</ul>
    <p class="cart-total">${un} ${un > 1 ? 'unidades' : 'unidade'} <b>Total ${brl(total)}</b></p>
    <p class="note" style="margin:0">Frete à parte: a JCN confirma o valor e o prazo pelo WhatsApp antes de enviar.</p></div>
  <div class="panel"><h2>Seus dados</h2><div class="rows">
    ${campo('nome', 'Nome completo ou razão social', 'autocomplete="name"')}
    <div class="grid2">${campo('doc', 'CPF ou CNPJ', 'inputmode="numeric"')}${campo('fone', 'WhatsApp com DDD', 'inputmode="tel" autocomplete="tel"')}</div>
    ${campo('email', 'E-mail (opcional)', 'type="email" autocomplete="email"')}</div></div>
  <div class="panel"><h2>Endereço de entrega</h2><div class="rows">
    <div class="grid2">${campo('cep', 'CEP', 'inputmode="numeric" autocomplete="postal-code"')}${campo('bairro', 'Bairro')}</div>
    <div class="grid-end">${campo('rua', 'Rua ou avenida', 'autocomplete="address-line1"')}${campo('numero', 'Número')}</div>
    ${campo('compl', 'Complemento (opcional)')}
    <div class="grid-end">${campo('cidade', 'Cidade')}<label class="field"><span>UF</span><select id="cp-uf" data-c="uf">${UFS.map(u => `<option ${u === c.uf ? 'selected' : ''}>${u}</option>`).join('')}</select></label></div></div></div>
  <div class="panel"><h2>Pagamento por PIX</h2>
    ${px.chave ? `<dl class="pixbox"><div><dt>Chave PIX</dt><dd id="pixChave">${esc(px.chave)}</dd></div>${px.favorecido ? `<div><dt>Favorecido</dt><dd>${esc(px.favorecido)}</dd></div>` : ''}${px.banco ? `<div><dt>Banco</dt><dd>${esc(px.banco)}</dd></div>` : ''}<div><dt>Valor</dt><dd>${brl(total)}</dd></div></dl>
      <button class="btn ghost sm" data-act="copiar-pix">Copiar chave</button>`
    : `<p class="note" style="margin:0">A chave PIX ainda não está disponível aqui. Peça pelo WhatsApp <a href="https://wa.me/551735223666?text=${encodeURIComponent('Olá! Fiz um pedido na loja da JCN Gourmet e preciso da chave PIX.')}" target="_blank" rel="noopener">(17) 3522-3666</a>, pague ${brl(total)} e anexe o comprovante abaixo.</p>`}
    <h3 class="sub3">Comprovante</h3>
    ${comp ? `<ul class="files"><li><span class="nm">${esc(comp.nome)}</span><span class="mt">${kb(comp.tamanho)}</span><button class="btn danger sm" data-act="comp-site-rem">Remover</button></li></ul>`
    : `<p class="note" style="margin:0 0 8px">Imagem ou PDF do comprovante do PIX. Sem ele o pedido não é enviado.</p>
    <label tabindex="0" class="btn ghost sm">Anexar comprovante<input type="file" accept="image/*,application/pdf" hidden data-file="comp-site"></label>`}</div>
  <label class="field"><span>Observações (opcional)</span><textarea id="cp-obs" data-c="obs">${esc(c.obs)}</textarea></label>
  <p class="err" id="cpErro" role="alert" ${ui.erroCompra ? '' : 'hidden'}>${esc(ui.erroCompra || '')}</p>
  <div class="foot"><button class="btn" data-act="enviar-pedido-site">Enviar pedido</button><button class="btn ghost" data-act="fechar">Continuar comprando</button></div>`;
}
function validarCompra(c) {
  const d = soDig(c.doc), f = soDig(c.fone), cep = soDig(c.cep);
  if (c.nome.trim().length < 5) return ['nome', 'Escreva o nome completo ou a razão social.'];
  if (d.length !== 11 && d.length !== 14) return ['doc', 'O CPF tem 11 números e o CNPJ tem 14. Confira o que foi digitado.'];
  if (f.length < 10 || f.length > 11) return ['fone', 'Informe o WhatsApp com DDD, por exemplo (17) 99999-0000.'];
  if (c.email.trim() && !/^\S+@\S+\.\S+$/.test(c.email.trim())) return ['email', 'O e-mail parece incompleto. Corrija ou deixe em branco.'];
  if (cep.length !== 8) return ['cep', 'O CEP tem 8 números.'];
  if (!c.rua.trim()) return ['rua', 'Informe a rua ou avenida da entrega.'];
  if (!c.numero.trim()) return ['numero', 'Informe o número. Se não houver, escreva "s/n".'];
  if (!c.cidade.trim()) return ['cidade', 'Informe a cidade da entrega.'];
  return null;
}
function dPedidoSite(p, dr) {
  const comp = p.pix.nomeComp ? { nome: p.pix.nomeComp } : (p.pix.arquivo && state.arquivos[p.pix.arquivo]), et = ['aguardando', 'expedicao', 'enviado'], ix = et.indexOf(p.envio), nota = notaDoSite(p.numero);
  return `<h2 class="dt">${dr.novo ? 'Pedido recebido' : 'Pedido nº ' + p.numero}</h2>
  ${dr.novo ? `<div class="acesso" role="status"><h2>Anote o número: ${p.numero}</h2><p>${p.pix.status === 'sem' ? 'Recebemos o seu pedido, mas o comprovante não subiu: envie de novo no botão abaixo.' : 'Recebemos o seu pedido e o comprovante.'} A JCN Gourmet confere o PIX e fala com você pelo WhatsApp ${esc(p.cliente.fone)} para combinar o frete e o prazo.</p></div>` : ''}
  <p style="margin:0 0 14px"><b>${esc(p.cliente.nome)}</b><br><span class="note">Feito em ${dataBR(p.criado)}.${p.cliente.endereco ? ' Entrega: ' + esc(enderecoTxt(p.cliente.endereco)) : ''}</span></p>
  <div class="tbl-wrap" style="margin-bottom:16px"><table class="tbl" style="min-width:0"><thead><tr><th>Item</th><th class="num">Qtd.</th><th class="num">Subtotal</th></tr></thead><tbody>
    ${p.itens.map(i => `<tr><td>${esc(i.nome)}${i.codigo ? `<br><span class="note">${esc(i.codigo)}</span>` : ''}</td><td class="num">${i.qtd}</td><td class="num">${brl(i.qtd * i.preco)}</td></tr>`).join('')}
    <tr><td colspan="2" class="num"><b>Total, sem o frete</b></td><td class="num"><b>${brl(totalPedido(p))}</b></td></tr></tbody></table></div>
  <div class="panel"><h2>Pagamento ${chip(PIX[p.pix.status])}</h2>
    <p class="note" style="margin:0">${p.pix.status === 'verificado' ? 'PIX conferido pela JCN.' : p.pix.status === 'recusado' ? 'O comprovante não foi aceito. Envie outro para o pedido voltar à conferência.' : comp ? 'Comprovante recebido: ' + esc(comp.nome) + '. Aguardando a conferência.' : 'Comprovante recebido. Aguardando a conferência.'}</p>
    ${(p.pix.status === 'recusado' || p.pix.status === 'sem') && nota && nota.chave ? `<div class="bar" style="margin:10px 0 0"><label tabindex="0" class="btn ghost sm">Enviar novo comprovante<input type="file" accept="image/*,application/pdf" hidden data-file="comp-site-pedido"></label></div>` : ''}</div>
  <div class="panel"><h2>Envio</h2><ol class="steps">${et.map((s, i) => `<li class="${i < ix ? 'done' : i === ix ? 'now' : ''}">${ENVIO[s][0]}</li>`).join('')}</ol></div>
  <p class="note">Dúvidas sobre este pedido: WhatsApp <a href="https://wa.me/551735223666?text=${encodeURIComponent('Olá! Tenho uma dúvida sobre o pedido nº ' + p.numero + ' da loja da JCN Gourmet.')}" target="_blank" rel="noopener">(17) 3522-3666</a>, informando o número ${p.numero}.</p>
  <div class="foot"><button class="btn" data-act="fechar">${dr.novo ? 'Voltar para a loja' : 'Fechar'}</button>${dr.novo ? '' : '<button class="btn ghost" data-act="meus-site">Outros pedidos</button>'}</div>`;
}
function dMeusSite(dr) {
  const l = meusSite().sort((a, b) => b.numero - a.numero);
  return `<h2 class="dt">Acompanhar pedido</h2>
  ${l.length ? `<div class="panel"><h2>Pedidos feitos neste aparelho</h2><ul class="files">${l.map(p => `<li><span class="nm">Nº ${p.numero} <span class="note">· ${dataBR(p.criado)} · ${brl(totalPedido(p))}</span></span>${chip(PIX[p.pix.status])}${chip(ENVIO[p.envio])}
    <button class="btn ghost sm" data-act="abrir-pedido-site" data-id="${esc(p.id)}">Abrir</button></li>`).join('')}</ul></div>` : ''}
  <div class="panel"><h2>${l.length ? 'Comprou em outro aparelho?' : 'Encontre o seu pedido'}</h2>
    <p class="note" style="margin:0 0 10px">Informe o número do pedido e o CPF ou CNPJ usado na compra.</p>
    <div class="grid2"><label class="field"><span>Número do pedido</span><input id="acNum" inputmode="numeric" value="${esc(dr.num || '')}"></label><label class="field"><span>CPF ou CNPJ</span><input id="acDoc" inputmode="numeric" value="${esc(dr.doc || '')}"></label></div>
    <p class="err" id="acErro" role="alert" ${dr.erro ? '' : 'hidden'}>${esc(dr.erro || '')}</p>
    <div class="bar" style="margin:10px 0 0"><button class="btn" data-act="buscar-pedido-site">Procurar</button></div></div>
  <div class="foot"><button class="btn ghost" data-act="fechar">Fechar</button></div>`;
}

Object.assign(acts, {
  'vit-cat': e => { ui.catSite = e.dataset.id; ui.buscaSite = ''; renderVitrine(); },
  'vit-ff': e => { ui.ffSite[e.dataset.k] = e.dataset.v; renderVitrine(); },
  'vit-limpar': () => { ui.buscaSite = ''; renderVitrine(); const b = $('#vitBusca'); if (b) b.focus(); },
  'sacola': () => { ui.erroCompra = ''; ui.drawer = { tipo: 'sacola', pub: true }; renderDrawer(); },
  'sacola-add': e => { const p = prod(e.dataset.id); if (!p || !naVitrine().includes(p)) return toast('Este produto não está mais disponível.'); const s = sacola(); s[p.id] = Math.min(999, (s[p.id] || 0) + 1); guardarSacola(); renderVitrine(); toast(`${rotulo(p)} na sacola.`); },
  'sac-rem': e => { delete sacola()[e.dataset.id]; guardarSacola(); renderVitrine(); renderDrawer(); },
  'comp-site-rem': () => { const c = compra(); if (c.comprovante) Files.remove(c.comprovante); c.comprovante = null; renderDrawer(); },
  'meus-site': () => { ui.drawer = { tipo: 'meus-site', pub: true, erro: '' }; renderDrawer(); },
  'abrir-pedido-site': e => { ui.drawer = { tipo: 'pedido-site', pub: true, id: e.dataset.id }; renderDrawer(); },
  'buscar-pedido-site': async () => {
    const n = parseInt(soDig($('#acNum').value), 10), d = soDig($('#acDoc').value);
    ui.drawer.num = $('#acNum').value; ui.drawer.doc = $('#acDoc').value;                 // o que foi digitado continua no campo se der erro
    const nao = () => { ui.drawer.erro = 'Não encontramos um pedido com esse número e esse documento. Confira os dois e tente de novo.'; renderDrawer(); };
    if (!n || !d) return nao();
    let a = null; try { a = await andamentoDoSite(n, d); } catch (err) { ui.drawer.erro = msgErro(err); return renderDrawer(); }
    if (!a) return nao();
    if (!notaDoSite(n)) guardarPedidosDoSite([{ numero: n, doc: d }, ...lerPedidosDoSite()]);
    await carregarPedidosDoSite();
    const p = state.daqui.find(x => x.numero === n); if (!p) return nao();
    ui.drawer = { tipo: 'pedido-site', pub: true, id: p.id }; renderDrawer(); renderVitrine();
  },
  'enviar-pedido-site': async () => {
    const itens = itensSacola(), c = compra();
    const falha = (campo, msg) => { ui.erroCompra = msg; renderDrawer(); const el = campo && $('#cp-' + campo); if (el) { el.focus(); el.scrollIntoView({ block: 'center' }); } else $('#cpErro').scrollIntoView({ block: 'center' }); };
    if (!itens.length) return falha('', 'A sacola está vazia.');
    const erro = validarCompra(c); if (erro) return falha(erro[0], erro[1]);
    if (!c.comprovante || !state.arquivos[c.comprovante]) return falha('', 'Anexe o comprovante do PIX para enviar o pedido.');
    if (ui.ocupado) return; ui.ocupado = true;
    const bt = $('[data-act=enviar-pedido-site]'); if (bt) { bt.disabled = true; bt.textContent = 'Enviando…'; }
    let r;
    try { r = await API.pedidoDoSite(c, itens, c.comprovante); }
    catch (err) { ui.ocupado = false; return falha('', msgErro(err)); }
    ui.ocupado = false;
    ui.sacola = {}; guardarSacola(); ui.compra = { ...c, obs: '', comprovante: null }; ui.erroCompra = '';
    const p = state.daqui.find(x => x.numero === r.numero);
    ui.drawer = { tipo: 'pedido-site', pub: true, id: p ? p.id : r.id, novo: true }; renderDrawer(); const dw = $('.drawer'); if (dw) dw.scrollTop = 0; renderVitrine();
  }
});
Object.assign(chgs, {
  'vit-busca': e => { ui.buscaSite = e.value; e.blur(); renderVitrine(); },
  'sac-qtd': e => { sacola()[e.dataset.id] = Math.min(999, Math.max(1, parseInt(e.value, 10) || 1)); guardarSacola(); renderVitrine(); renderDrawer(); },
  'loja-site': e => {
    const l = state.conteudo.loja; if (e.dataset.k === 'ativa') l.ativa = e.checked; else { l.acrescimo = Math.min(500, Math.max(0, parseFloat(String(e.value).replace(',', '.')) || 0)); e.value = l.acrescimo; }
    salvar('conteudo'); const z = state.catalogo.produtos.find(p => p.preco > 0), ex = $('#ljExemplo'); if (z && ex) ex.textContent = `Exemplo: ${z.nome} sai de ${brl(z.preco)} na tabela para ${brl(precoSite(z))} no site.`;
  }
});
Object.assign(uploads, {
  'comp-site': async f => { if (!PDF_IMG(f)) { ui.erroCompra = 'Envie o comprovante em imagem ou PDF.'; return renderDrawer(); } const m = await Files.put(f); compra().comprovante = m.id; ui.erroCompra = ''; renderDrawer(); toast('Comprovante anexado.'); },
  'comp-site-pedido': async f => {
    if (!PDF_IMG(f)) return toast('Envie o comprovante em imagem ou PDF.');
    const p = ui.drawer && state.daqui.find(x => x.id === ui.drawer.id), nota = p && notaDoSite(p.numero); if (!p || !nota || !nota.chave || p.pix.status === 'verificado') return;
    const m = await Files.put(f);
    try { nota.comprovante = await API.comprovanteDoSite(nota, m.id); guardarPedidosDoSite(lerPedidosDoSite().map(n => n.numero === nota.numero ? nota : n)); toast('Comprovante enviado para conferência.'); }
    catch (err) { toast(msgErro(err)); }
    if (papelAtual()) await carregarPedidos(); else await carregarPedidosDoSite();
    const q = state.daqui.find(x => x.numero === nota.numero); if (q && ui.drawer) ui.drawer.id = q.id; renderDrawer();
  }
});
document.addEventListener('input', ev => { const t = ev.target; if (t.dataset && t.dataset.c && ui.compra) ui.compra[t.dataset.c] = t.value; });

/* ---------- Financeiro (administração): quanto vendeu, o que falta receber e os boletos para aprovar ----------
   "Vendido" = pedidos com pagamento confirmado: PIX verificado ou boleto aprovado.
   Venda de loja de e-commerce conta para o vendedor responsável por ela. */
const PERIODOS = [['mes', 'Este mês'], ['anterior', 'Mês passado'], ['90', 'Últimos 90 dias'], ['ano', 'Este ano'], ['tudo', 'Desde o início']];
function intervalo(k) {
  const h = hojeISO(), ano = +h.slice(0, 4), mes = +h.slice(5, 7), z = n => String(n).padStart(2, '0');
  if (k === 'mes') return [`${ano}-${z(mes)}-01`, h];
  if (k === 'anterior') { const a = mes === 1 ? ano - 1 : ano, m = mes === 1 ? 12 : mes - 1; return [`${a}-${z(m)}-01`, somaDias(`${ano}-${z(mes)}-01`, -1)]; }
  if (k === '90') return [somaDias(h, -89), h];
  if (k === 'ano') return [`${ano}-01-01`, h];
  return ['0000-00-00', '9999-12-31'];
}
const noPeriodo = (p, [de, ate]) => p.criado >= de && p.criado <= ate;
const somaPed = l => l.reduce((s, p) => s + totalPedido(p), 0);
const canalDe = p => p.origem === 'ecommerce' ? 'E-commerce' : p.origem === 'site' ? 'Loja do site' : 'Vendedores';
const MESES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
const diasEntre = (a, b) => Math.round((new Date(b + 'T12:00:00') - new Date(a + 'T12:00:00')) / 86400000);

function vFinanceiro() {
  const per = PERIODOS.some(x => x[0] === ui.finPer) ? ui.finPer : (ui.finPer = 'mes'), faixa = intervalo(per), hoje = hojeISO();
  const todos = state.pedidos.filter(p => !p.cancelado), noPer = todos.filter(p => noPeriodo(p, faixa));
  const vend = noPer.filter(pagoOk), aguard = noPer.filter(paraConferir), semPag = noPer.filter(p => !ehBoleto(p) && p.pix.status === 'sem');
  const total = somaPed(vend);
  // recebido e a receber
  const parc = todos.filter(p => ehBoleto(p) && p.pagamento.status === 'aprovado').flatMap(p => parcelasDe(p).map(x => ({ ...x, p })));
  const recebidoPer = somaPed(vend.filter(p => !ehBoleto(p))) + vend.filter(ehBoleto).reduce((s, p) => s + parcelasDe(p).filter(x => x.recebida).reduce((t, x) => t + x.valor, 0), 0);
  const abertas = parc.filter(x => !x.recebida).sort((a, b) => a.vence < b.vence ? -1 : a.vence > b.vence ? 1 : a.p.numero - b.p.numero), vencidas = abertas.filter(x => x.vence < hoje);
  const aReceber = abertas.reduce((s, x) => s + x.valor, 0);
  const boletos = todos.filter(p => ehBoleto(p) && p.pagamento.status === 'pendente').sort((a, b) => a.numero - b.numero);
  // por vendedor: vendas próprias + lojas de e-commerce que ele atende
  const linhas = new Map();
  const linha = (k, nome) => { if (!linhas.has(k)) linhas.set(k, { nome, pn: 0, pv: 0, ln: 0, lv: 0 }); return linhas.get(k); };
  const marca = u => u.nome + (u.papel === 'admin' ? ' (administração)' : u.papel === 'representante' ? ' (representante)' : '');
  state.usuarios.filter(u => u.ativo && (u.papel === 'vendedor' || u.papel === 'representante')).forEach(u => linha(u.id, marca(u)));
  vend.forEach(p => {
    const v = totalPedido(p);
    if (p.origem === 'site') { const l = linha('~site', 'Loja do site (sem vendedor)'); l.pn++; l.pv += v; }
    else if (p.origem === 'ecommerce') { const r = respDe(p), l = r && user(r) ? linha(r, user(r).nome) : linha('~sem', 'E-commerce sem vendedor definido'); l.ln++; l.lv += v; }
    else { const u = user(p.vendedor), l = linha(p.vendedor || '~?', u ? marca(u) : 'Usuário removido'); l.pn++; l.pv += v; }
  });
  const porVend = [...linhas.values()].sort((a, b) => (b.pv + b.lv) - (a.pv + a.lv));
  // por loja de e-commerce
  const lojasV = lojas().map(l => { const ps = vend.filter(p => p.origem === 'ecommerce' && p.vendedor === l.id); return { l, n: ps.length, v: somaPed(ps) }; }).filter(x => x.n).sort((a, b) => b.v - a.v);
  const canais = ['Vendedores', 'E-commerce', 'Loja do site'].map(c => { const ps = vend.filter(p => canalDe(p) === c); return [c, ps.length, somaPed(ps)]; });
  // produtos
  const pm = new Map(); vend.forEach(p => p.itens.forEach(i => { const k = i.codigo || i.nome, o = pm.get(k) || { nome: i.nome, codigo: i.codigo, q: 0, v: 0 }; o.q += i.qtd; o.v += i.qtd * i.preco; pm.set(k, o); }));
  const prods = [...pm.values()].sort((a, b) => b.v - a.v).slice(0, 8);
  // últimos 6 meses, sempre
  const mesesL = []; { let a = +hoje.slice(0, 4), m = +hoje.slice(5, 7); for (let i = 0; i < 6; i++) { mesesL.push(`${a}-${String(m).padStart(2, '0')}`); m--; if (!m) { m = 12; a--; } } }
  const porMes = mesesL.map(k => { const ps = todos.filter(p => p.criado.slice(0, 7) === k && pagoOk(p)); return [k, ps.length, somaPed(ps)]; });
  const tile = (rot, valor, sub, id) => `<div class="tile" id="${id}"><span class="t-rot">${rot}</span><b class="t-val">${valor}</b><span class="t-sub">${sub}</span></div>`;
  const pl = (n, um, varios) => `${n} ${n === 1 ? um : varios}`;
  return `<h1>Financeiro</h1><p class="sub">Quanto a JCN vendeu, o que já entrou, o que falta receber e os boletos que esperam aprovação. Conta como vendido o pedido com PIX verificado ou boleto aprovado.</p>
  <div class="bar"><label class="sr" for="finPer">Período</label><select id="finPer" class="inp" style="width:auto" data-chg="fin-per">${PERIODOS.map(([k, t]) => `<option value="${k}" ${k === per ? 'selected' : ''}>${t}</option>`).join('')}</select>
    <span class="note">${per === 'tudo' ? 'Todos os pedidos' : `Pedidos de ${dataBR(faixa[0])} a ${dataBR(faixa[1])}`}</span></div>
  <div class="tiles">
    ${tile('Vendido', brl(total), vend.length ? `${pl(vend.length, 'pedido', 'pedidos')}, média de ${brl(total / vend.length)}` : 'Nenhum pedido confirmado no período', 'tVendido')}
    ${tile('Recebido', brl(recebidoPer), 'PIX verificados e parcelas de boleto já recebidas', 'tRecebido')}
    ${tile('A receber em boleto', brl(aReceber), abertas.length ? `${pl(abertas.length, 'parcela em aberto', 'parcelas em aberto')}${vencidas.length ? ', ' + pl(vencidas.length, 'vencida', 'vencidas') : ''}` : 'Nenhuma parcela em aberto', 'tReceber')}
    ${tile('Aguardando conferência', brl(somaPed(aguard)), aguard.length ? `${pl(aguard.filter(p => !ehBoleto(p)).length, 'PIX para conferir', 'PIX para conferir')}, ${pl(aguard.filter(ehBoleto).length, 'boleto para aprovar', 'boletos para aprovar')}` : 'Nada esperando por você', 'tAguardando')}
  </div>
  ${semPag.length ? `<p class="note" style="margin:-4px 0 16px">Fora dessas contas: ${pl(semPag.length, 'pedido', 'pedidos')} sem comprovante de PIX, somando ${brl(somaPed(semPag))}.</p>` : ''}

  <div class="panel" id="finBoletos"><h2>Boletos para aprovar ${boletos.length ? chip([String(boletos.length), 'warn']) : ''}</h2>
    ${boletos.length ? `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Nº</th><th>Data</th><th>Cliente</th><th>Vendedor</th><th>Parcelas</th><th class="num">Total</th><th></th></tr></thead><tbody>
      ${boletos.map(p => `<tr><td><b>${p.numero}</b></td><td>${dataBR(p.criado)}</td><td>${esc(p.cliente.nome)}<br><span class="note">${esc(p.cliente.doc || p.cliente.cidade || '')}</span></td><td>${esc((user(p.vendedor) || {}).nome || '')}</td>
        <td>${esc(prazosTxt(p.pagamento.dias))}</td><td class="num">${brl(totalPedido(p))}</td><td><button class="btn sm" data-act="abrir-pedido" data-id="${esc(p.id)}">Analisar</button></td></tr>`).join('')}</tbody></table></div>`
    : '<p class="note" style="margin:0">Nenhum pedido de boleto esperando aprovação.</p>'}</div>

  <div class="panel" id="finVend"><h2>Vendas por vendedor e representante</h2>
    <p class="note" style="margin:0 0 10px">A venda de uma loja de e-commerce entra para o vendedor responsável por ela.</p>
    <div class="tbl-wrap"><table class="tbl"><thead><tr><th>Quem vendeu</th><th class="num">Pedidos próprios</th><th class="num">Valor</th><th class="num">Pedidos das lojas</th><th class="num">Valor</th><th class="num">Total</th></tr></thead><tbody>
      ${porVend.map(l => `<tr><td><b>${esc(l.nome)}</b></td><td class="num">${l.pn}</td><td class="num">${brl(l.pv)}</td><td class="num">${l.ln}</td><td class="num">${brl(l.lv)}</td><td class="num"><b>${brl(l.pv + l.lv)}</b></td></tr>`).join('')}
      <tr><td><b>Total</b></td><td class="num">${porVend.reduce((s, l) => s + l.pn, 0)}</td><td class="num">${brl(porVend.reduce((s, l) => s + l.pv, 0))}</td><td class="num">${porVend.reduce((s, l) => s + l.ln, 0)}</td><td class="num">${brl(porVend.reduce((s, l) => s + l.lv, 0))}</td><td class="num"><b>${brl(total)}</b></td></tr></tbody></table></div></div>

  <div class="fin2">
    <div class="panel" id="finCanal"><h2>Por canal</h2><div class="tbl-wrap"><table class="tbl" style="min-width:0"><thead><tr><th>Canal</th><th class="num">Pedidos</th><th class="num">Vendido</th></tr></thead><tbody>
      ${canais.map(([c, n, v]) => `<tr><td>${c}</td><td class="num">${n}</td><td class="num">${brl(v)}</td></tr>`).join('')}</tbody></table></div></div>
    <div class="panel" id="finMes"><h2>Últimos 6 meses</h2><div class="tbl-wrap"><table class="tbl" style="min-width:0"><thead><tr><th>Mês</th><th class="num">Pedidos</th><th class="num">Vendido</th></tr></thead><tbody>
      ${porMes.map(([k, n, v]) => `<tr><td>${MESES[+k.slice(5) - 1]} de ${k.slice(0, 4)}</td><td class="num">${n}</td><td class="num">${brl(v)}</td></tr>`).join('')}</tbody></table></div></div>
  </div>

  <div class="panel" id="finLojas"><h2>Por loja de e-commerce</h2>
    ${lojasV.length ? `<div class="tbl-wrap"><table class="tbl" style="min-width:0"><thead><tr><th>Loja</th><th>Vendedor responsável</th><th class="num">Pedidos</th><th class="num">Vendido</th></tr></thead><tbody>
      ${lojasV.map(({ l, n, v }) => `<tr><td><b>${esc(l.nome)}</b></td><td>${l.vendedorResp && user(l.vendedorResp) ? esc(user(l.vendedorResp).nome) : chip(['definir em Contas e-commerce', 'warn'])}</td><td class="num">${n}</td><td class="num">${brl(v)}</td></tr>`).join('')}</tbody></table></div>`
    : '<p class="note" style="margin:0">Nenhuma venda de e-commerce confirmada no período.</p>'}</div>

  <div class="panel" id="finParcelas"><h2>Parcelas de boleto em aberto</h2>
    ${abertas.length ? `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Vencimento</th><th>Pedido</th><th>Cliente</th><th>Parcela</th><th class="num">Valor</th><th>Situação</th><th>Recebida</th></tr></thead><tbody>
      ${abertas.map(x => { const d = diasEntre(hoje, x.vence); return `<tr><td>${dataBR(x.vence)}</td><td><button class="lnk" data-act="abrir-pedido" data-id="${esc(x.p.id)}">nº ${x.p.numero}</button></td><td>${esc(x.p.cliente.nome)}</td><td>${x.n} de ${x.de}</td><td class="num">${brl(x.valor)}</td>
        <td>${d < 0 ? chip([`Vencida há ${pl(-d, 'dia', 'dias')}`, 'bad']) : d === 0 ? chip(['Vence hoje', 'warn']) : chip([`Vence em ${pl(d, 'dia', 'dias')}`, ''])}</td>
        <td><input type="checkbox" class="toggle" data-act="parc-rec" data-id="${esc(x.p.id)}" data-d="${x.dias}" aria-label="Parcela ${x.n} do pedido ${x.p.numero} recebida"></td></tr>`; }).join('')}</tbody></table></div>`
    : '<p class="note" style="margin:0">Nenhuma parcela em aberto. As parcelas aparecem aqui quando um boleto é aprovado.</p>'}</div>

  <div class="panel" id="finProd"><h2>Produtos mais vendidos</h2>
    ${prods.length ? `<div class="tbl-wrap"><table class="tbl" style="min-width:0"><thead><tr><th>Produto</th><th>Código</th><th class="num">Unidades</th><th class="num">Vendido</th></tr></thead><tbody>
      ${prods.map(o => `<tr><td>${esc(o.nome)}</td><td>${esc(o.codigo || '')}</td><td class="num">${o.q}</td><td class="num">${brl(o.v)}</td></tr>`).join('')}</tbody></table></div>`
    : '<p class="note" style="margin:0">Nenhuma venda confirmada no período.</p>'}</div>`;
}
Object.assign(chgs, { 'fin-per': e => { ui.finPer = e.value; renderApp(); } });

/* ---------- galeria de fotos (vendedores, representantes, administração e lojas de e-commerce) ----------
   Mostra as fotos cadastradas nos produtos, separadas por categoria e por produto. Foto nova colocada no
   cadastro do produto aparece aqui sozinha. A loja de e-commerce vê só os produtos liberados para ela. */
const extDe = t => ({ 'image/webp': 'webp', 'image/png': 'png', 'image/jpeg': 'jpg', 'image/svg+xml': 'svg', 'image/gif': 'gif' }[t] || 'jpg');
const nomeArquivo = (base, i, n) => nomeSeguro(base).replace(/\.[a-z0-9]+$/i, '') + (n > 1 ? '-' + (i + 1) : '');
function produtosDaGaleria(u) {
  const lista = u.papel === 'ecommerce' ? liberadosDe(u).map(x => x.p) : vendaveis();
  return u.papel === 'admin' ? lista : lista.filter(p => p.fotos && p.fotos.length);     // a administração vê também os produtos ainda sem foto, para colocar
}
function blocosDaGaleria(u) {
  const q = (ui.galBusca || '').trim().toLowerCase(), cf = ui.galCat || '';
  const ps = produtosDaGaleria(u).filter(p => !cf || p.cat === cf), bate = p => (p.nome + ' ' + (p.codigo || '') + ' ' + (p.cor || '')).toLowerCase().includes(q);
  return state.catalogo.categorias.map(c => {
    const grupos = modelos(ps.filter(p => p.cat === c.id)).filter(g => !q || g.some(bate)).map(g => {
      g = g.slice().sort((a, b) => (a.grelha === 'ferro' ? 0 : 1) - (b.grelha === 'ferro' ? 0 : 1));
      const p = g[0], cods = g.map(x => x.codigo).filter(Boolean), curto = c.id === 'colors' ? p.nome : p.nome.split(',')[0];
      const titulo = c.id === 'colors' ? `${p.nome} (${p.cor})` : p.nome;
      // fogão de duas grelhas: cada grelha tem as fotos dela, para ver e baixar separado
      const vars = g.length > 1 && g.every(x => x.grelha) ? g.map(x => ({ p: x, rot: 'Grelha ' + GRELHAS[x.grelha].toLowerCase(), fotos: x.fotos.slice(), base: (x.codigo || '') + '-' + curto + '-grelha-' + GRELHAS[x.grelha] })) : null;
      const sel = vars ? (vars.find(v => v.p.id === (ui.galGr || {})[p.id]) || vars[0]) : null;
      return { id: p.id, titulo, cods, vars, sel, fotos: sel ? sel.fotos : [...new Set(g.flatMap(x => x.fotos))], base: sel ? sel.base : (cods[0] || '') + '-' + curto };
    });
    return { c, grupos };
  }).filter(b => b.grupos.length);
}
function vGaleria(u) {
  const loja = u.papel === 'ecommerce', blocos = blocosDaGaleria(u), total = blocos.reduce((s, b) => s + b.grupos.reduce((t, g) => t + g.fotos.length, 0), 0);
  const cats = state.catalogo.categorias.filter(c => produtosDaGaleria(u).some(p => p.cat === c.id));
  const site = !loja && !ui.galCat && !ui.galBusca ? [...new Set([...(state.conteudo.galeria || []), ...(state.conteudo.linhas || []).filter(l => l.ativo).flatMap(l => l.fotos || [])])] : [];
  const foto = (ref, nome, alt) => `<figure class="gfoto"><button class="gimg" data-act="gal-ver" data-ref="${esc(ref)}" data-nome="${esc(nome)}" aria-label="Ampliar ${esc(alt)}"><img loading="lazy" src="${src(ref)}" alt="${esc(alt)}"></button>
      <button class="btn ghost sm" data-act="gal-baixar" data-ref="${esc(ref)}" data-nome="${esc(nome)}">Baixar</button></figure>`;
  return `<h1>Galeria de fotos</h1><p class="sub">${loja ? 'Fotos dos produtos liberados para a sua loja, para usar na divulgação.' : 'Todas as fotos dos produtos, separadas por categoria e por produto. Foto nova colocada no cadastro de um produto aparece aqui sozinha.'}</p>
  <div class="bar"><select id="galCat" class="inp" style="width:auto" data-chg="gal-cat" aria-label="Categoria"><option value="">Todas as categorias</option>${cats.map(c => `<option value="${esc(c.id)}" ${ui.galCat === c.id ? 'selected' : ''}>${esc(c.nome)}</option>`).join('')}</select>
    <input id="galBusca" class="inp" style="width:min(18rem,100%)" type="search" placeholder="Buscar por nome, código ou cor" value="${esc(ui.galBusca || '')}" aria-label="Buscar foto"><span class="note">${total} foto${total === 1 ? '' : 's'}</span></div>
  ${!blocos.length && !site.length ? `<div class="panel"><p class="note" style="margin:0">${loja && !produtosDaGaleria(u).length ? 'Ainda não há produtos com foto liberados para a sua loja.' : 'Nenhuma foto encontrada.'}</p></div>` : ''}
  ${blocos.map(b => `<section class="galcat"><h2>${esc(b.c.nome)}</h2><div class="galcards">
    ${b.grupos.map(g => `<article class="card galcard">
      ${g.fotos.length ? `<button class="gimg" data-act="gal-ver" data-ref="${esc(g.fotos[0])}" data-nome="${esc(nomeArquivo(g.base, 0, g.fotos.length))}" aria-label="Ampliar ${esc(g.titulo)}"><img loading="lazy" src="${src(g.fotos[0])}" alt="${esc(g.titulo)}"></button>` : '<div class="gimg gvazio">Sem foto ainda</div>'}
      ${g.fotos.length > 1 ? `<div class="galmini">${g.fotos.slice(1).map((r, i) => `<button class="gimg" data-act="gal-ver" data-ref="${esc(r)}" data-nome="${esc(nomeArquivo(g.base, i + 1, g.fotos.length))}" aria-label="Ampliar outra foto de ${esc(g.titulo)}"><img loading="lazy" src="${src(r)}" alt=""></button>`).join('')}</div>` : ''}
      <div><b>${esc(g.titulo)}</b>${g.cods.length ? `<div class="note">${esc(g.cods.join(' · '))}</div>` : ''}</div>
      ${g.vars ? `<div class="gr-tabs" role="tablist" aria-label="Grelha">${g.vars.map(v => `<button role="tab" aria-selected="${v === g.sel}" data-act="gal-gr" data-g="${esc(g.id)}" data-p="${esc(v.p.id)}">${esc(GRELHAS[v.p.grelha])}</button>`).join('')}</div>` : ''}
      ${u.papel === 'admin' ? `<button class="btn ghost sm" data-act="gal-editar" data-id="${esc(g.vars ? g.sel.p.id : g.id)}">Editar${g.vars ? ' · ' + esc(GRELHAS[g.sel.p.grelha].toLowerCase()) : ''}</button>` : ''}
      ${g.vars ? g.vars.map(v => `<button class="btn ${v === g.sel ? '' : 'ghost '}sm" data-act="gal-baixar-prod" data-id="${esc(v.p.id)}" ${v.fotos.length ? '' : 'disabled'}>Baixar · ${esc(v.rot.toLowerCase().replace('grelha ', 'grelha '))} (${v.fotos.length})</button>`).join('')
      : !g.fotos.length ? '' : g.fotos.length > 1 ? `<button class="btn sm" data-act="gal-baixar-todas" data-id="${esc(g.id)}">Baixar as ${g.fotos.length} fotos</button>`
        : `<button class="btn ghost sm" data-act="gal-baixar" data-ref="${esc(g.fotos[0])}" data-nome="${esc(nomeArquivo(g.base, 0, 1))}">Baixar foto</button>`}
    </article>`).join('')}</div></section>`).join('')}
  ${site.length ? `<section class="galcat"><h2>Fotos do site</h2><div class="panel galprod"><div class="galtop"><div><b>Ambientes e outras linhas</b></div>
    <button class="btn sm" data-act="gal-baixar-site">Baixar todas (${site.length})</button></div>
    <div class="galgrid">${site.map((r, i) => foto(r, 'jcn-gourmet-' + (i + 1), 'Foto do site JCN Gourmet') .replace('</figure>', u.papel === 'admin' && (state.conteudo.galeria || []).includes(r) ? `<button class="btn danger sm" data-act="gal-rem-site" data-ref="${esc(r)}" data-confirm="Confirmar: remover do site">Remover do site</button></figure>` : '</figure>')).join('')}</div></div></section>` : ''}`;
}
async function baixarFoto(ref, nome) {
  const r = await fetch(src(ref)); if (!r.ok) throw new Error('foto');
  const b = await r.blob(), url = URL.createObjectURL(b), a = document.createElement('a');
  a.href = url; a.download = nome + '.' + extDe(b.type); document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 4000);
}
async function baixarVarias(lista) {
  toast(`Baixando ${lista.length} fotos…`);
  try { for (const [ref, nome] of lista) { await baixarFoto(ref, nome); await new Promise(r => setTimeout(r, 350)); } toast('Fotos baixadas. Se o navegador perguntar, permita baixar vários arquivos.'); }
  catch (e) { toast('Não foi possível baixar uma das fotos. Tente de novo.'); }
}
Object.assign(acts, {
  'gal-gr': e => { ui.galGr = ui.galGr || {}; ui.galGr[e.dataset.g] = e.dataset.p; renderApp(); },
  'gal-baixar-prod': e => { const u = eu(); if (!u) return; const v = blocosDaGaleria(u).flatMap(b => b.grupos).flatMap(g => g.vars || []).find(x => x.p.id === e.dataset.id); if (!v || !v.fotos.length) return;
    if (v.fotos.length === 1) baixarFoto(v.fotos[0], nomeArquivo(v.base, 0, 1)).catch(() => toast('Não foi possível baixar a foto. Tente de novo.')); else baixarVarias(v.fotos.map((r, i) => [r, nomeArquivo(v.base, i, v.fotos.length)])); }
});
Object.assign(acts, {
  'gal-ver': e => {
    const v = document.createElement('div'); v.className = 'viewer';
    v.innerHTML = `<div class="vb"><b>${esc(e.dataset.nome)}</b><button class="btn sm" data-act="gal-baixar" data-ref="${esc(e.dataset.ref)}" data-nome="${esc(e.dataset.nome)}">Baixar</button><button class="btn ghost sm" style="color:#fff;border-color:#fff" data-act="fechar-viewer">Fechar</button></div>
      <div class="vc"><img src="${src(e.dataset.ref)}" alt="${esc(e.dataset.nome)}"></div>`;
    document.body.appendChild(v);
  },
  'gal-baixar': async e => { try { await baixarFoto(e.dataset.ref, e.dataset.nome); } catch (x) { toast('Não foi possível baixar a foto. Tente de novo.'); } },
  'gal-baixar-todas': e => { const u = eu(); if (!u) return; const g = blocosDaGaleria(u).flatMap(b => b.grupos).find(x => x.id === e.dataset.id); if (g) baixarVarias(g.fotos.map((r, i) => [r, nomeArquivo(g.base, i, g.fotos.length)])); },
  'gal-baixar-site': () => { const s = [...new Set([...(state.conteudo.galeria || []), ...(state.conteudo.linhas || []).filter(l => l.ativo).flatMap(l => l.fotos || [])])]; baixarVarias(s.map((r, i) => [r, 'jcn-gourmet-' + (i + 1)])); }
});
Object.assign(acts, {
  // administração: tira a foto do produto (nos fogões de duas grelhas, dos dois códigos)
  'gal-rem-foto': e => {
    if (eu().papel !== 'admin') return;
    const p = prod(e.dataset.id), ref = e.dataset.ref; if (!p) return;
    p.fotos = p.fotos.filter(f => f !== ref); salvar('catalogo'); refresh(); toast('Foto removida de ' + p.nome + '.');
  },
  'gal-rem-site': e => {
    if (eu().papel !== 'admin') return;
    state.conteudo.galeria = state.conteudo.galeria.filter(f => f !== e.dataset.ref); salvar('conteudo'); renderApp(); toast('Foto removida do site.');
  }
});
// administração: gaveta para editar as fotos do produto (tirar, escolher a principal e colocar novas)
function dGalEditar(dr, u) {
  const p = prod(dr.id); if (!p || u.papel !== 'admin') return '';
  const grupo = (p.grupo ? state.catalogo.produtos.filter(x => x.grupo === p.grupo) : [p]).sort((a, b) => (a.grelha === 'ferro' ? 0 : 1) - (b.grelha === 'ferro' ? 0 : 1));
  const tabs = grupo.length > 1 && grupo.every(x => x.grelha);
  return `<h2 class="dt">Fotos de ${esc(p.cat === 'colors' ? `${p.nome} (${p.cor})` : p.nome.split(', grelha')[0])}</h2>
  ${tabs ? `<div class="tabs gr-tabs-d" role="tablist">${grupo.map(x => `<button role="tab" aria-selected="${x.id === p.id}" data-act="ged-gr" data-id="${esc(x.id)}">Grelha ${esc(GRELHAS[x.grelha].toLowerCase())} · ${esc(x.codigo || '')} (${x.fotos.length})</button>`).join('')}</div>` : ''}
  <p class="note">${esc(p.codigo || '')}${tabs ? ` · estas fotos são só da grelha ${esc(GRELHAS[p.grelha].toLowerCase())}` : ''}. A primeira foto é a que aparece no site e nas listas.</p>
  ${p.fotos.length ? `<div class="ged">${p.fotos.map((r, i) => `<figure class="ged-f${i === 0 ? ' prin' : ''}"><div class="ged-img"><img src="${src(r)}" alt="Foto ${i + 1}"></div>
    ${i === 0 ? '<span class="chip ok">Principal</span>' : `<button class="btn ghost sm" data-act="ged-principal" data-ref="${esc(r)}">Usar como principal</button>`}
    <button class="btn danger sm" data-act="gal-rem-foto" data-id="${esc(p.id)}" data-ref="${esc(r)}" data-confirm="Confirmar remover">Remover</button></figure>`).join('')}</div>`
    : '<p class="note">Este produto ainda não tem foto.</p>'}
  <div class="foot"><label tabindex="0" class="btn">Adicionar fotos<input type="file" accept="image/*" multiple hidden data-file="gal-foto" data-id="${esc(p.id)}"></label><button class="btn ghost" data-act="fechar">Fechar</button></div>`;
}
Object.assign(acts, {
  'ged-gr': e => { if (!ui.drawer) return; ui.drawer.id = e.dataset.id; ui.galGr = ui.galGr || {}; const p = prod(e.dataset.id), g0 = p && p.grupo ? state.catalogo.produtos.filter(x => x.grupo === p.grupo).sort((a, b) => (a.grelha === 'ferro' ? 0 : 1) - (b.grelha === 'ferro' ? 0 : 1))[0] : null; if (g0) ui.galGr[g0.id] = p.id; refresh(); },
  'gal-editar': e => { if (eu().papel !== 'admin') return; ui.drawer = { tipo: 'gal-editar', id: e.dataset.id }; renderDrawer(); },
  'ged-principal': e => {
    if (eu().papel !== 'admin' || !ui.drawer) return; const p = prod(ui.drawer.id), ref = e.dataset.ref; if (!p) return;
    p.fotos = [ref, ...p.fotos.filter(f => f !== ref)]; salvar('catalogo'); refresh(); toast('Foto principal trocada.');
  }
});
Object.assign(uploads, {
  // administração: foto nova direto na galeria vai para o cadastro do produto (e aparece no site e para as lojas)
  'gal-foto': async (f, t) => {
    if (eu().papel !== 'admin') return;
    const p = prod(t.dataset.id); if (!p) return;
    const m = await Files.put(f, { imagem: true });
    await quandoLivre();
    const caminho = await Files.publicar(m.id, 'produtos/' + p.id);                 // sobe uma vez só
    p.fotos.push('pub:' + caminho); salvar('catalogo');       // fogão de duas grelhas: a foto entra só na grelha escolhida refresh(); toast('Foto adicionada a ' + p.nome + '.');
  }
});
Object.assign(chgs, { 'gal-cat': e => { ui.galCat = e.value; renderApp(); } });
let tGal = null;
document.addEventListener('input', ev => {
  if (ev.target.id !== 'galBusca') return;
  ui.galBusca = ev.target.value; clearTimeout(tGal);
  tGal = setTimeout(() => { renderApp(); const i = $('#galBusca'); if (i) { i.focus(); i.setSelectionRange(i.value.length, i.value.length); } }, 250);
});

/* ---------- Registro de ligações e possíveis clientes (administração e vendedores) ----------
   O vendedor registra cada ligação (loja, telefone, comprador, cidade, resultado e tratativa).
   A loja entra sozinha na base de possíveis clientes (uma por telefone) e a última ligação define a
   situação dela. A administração tem o controle de todas as ligações e o relatório por dia, semana e mês. */
const RESULTADOS = {
  interessado: ['Interessado', 'ok'], retornar: ['Pediu retorno', 'info'], nao_atendeu: ['Não atendeu', 'warn'],
  sem_interesse: ['Sem interesse', 'bad'], cliente: ['Virou cliente', 'ok'], numero_errado: ['Número errado', 'bad']
};
const SITUACOES = { novo: ['Novo', ''], ...RESULTADOS };
const pedeRetorno = r => r === 'retornar' || r === 'nao_atendeu';      // nestes resultados a data do retorno é obrigatória (o banco também confere no "Não atendeu")
const rotRetorno = r => pedeRetorno(r) ? 'Retornar em *' : 'Retornar em (opcional)';
const podeCRM = u => u && (u.papel === 'admin' || u.papel === 'vendedor');
const telFmt = t => { const d = soDig(t); return d.length === 11 ? `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}` : d.length === 10 ? `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}` : d; };
const diaDe = iso => dataLocal(iso);
const horaDe = iso => new Date(iso).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
const nomeVend = id => (user(id) || ((state.crm || {}).equipe || []).find(x => x.id === id) || {}).nome || 'Usuário removido';
const crm = () => state.crm || { prospects: [], ligacoes: [] };
const prospectDe = id => crm().prospects.find(p => p.id === id) || (crm().fora || []).find(p => p.id === id);
// região de cada vendedora (vendas_regioes no banco): a loja é da vendedora do estado e, em SP, do DDD do telefone
const lojaDeFora = id => !crm().prospects.some(p => p.id === id) && (crm().fora || []).some(p => p.id === id);
const regiaoDe = vid => { const rs = (crm().regioes || []).filter(r => r.vendedor_id === vid), ds = rs.filter(r => r.ddd), o = {}; ds.forEach(r => (o[r.uf] = o[r.uf] || []).push(r.ddd));
  return Object.entries(o).map(([uf, l]) => `${uf} (DDD ${l.join(', ')})`).concat(rs.filter(r => !r.ddd).map(r => r.uf)).join(', '); };
const donaDe = p => p.vendedora_id ? nomeVend(p.vendedora_id) : 'Sem região';
const avisoRegiao = (r, u, base) => u.papel === 'admin' || !(crm().regioes || []).length ? base : !r.vendedora_id ? base + ' Esta loja ficou sem região (o DDD não é do estado informado): confira com a administração.'
  : r.vendedora_id !== u.id ? `${base} A loja é da região de ${nomeVend(r.vendedora_id)}: o retorno fica com ela.` : base;
const chipRes = k => chip(SITUACOES[k] || [k, '']);
const ligDe = pid => crm().ligacoes.filter(l => l.prospect_id === pid);
// cada cliente uma vez: da lista de ligações (a mais nova primeiro), fica só a mais recente de cada loja
const ultimas = ls => { const v = new Set(); return ls.filter(l => !v.has(l.prospect_id) && v.add(l.prospect_id)); };
// a mesma conta do banco (atualização 29): telefone com ou sem o 9 e nome sem acento, espaço ou pontuação
const chaveLoja = t => String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]/g, '');
const chaveTel = t => { const d = soDig(t).replace(/^0+/, '').replace(/^55(?=\d{10,11}$)/, ''); return /^\d{2}[6-9]\d{7}$/.test(d) ? d.slice(0, 2) + '9' + d.slice(2) : d; };
const lojaDoTel = t => { const k = chaveTel(t); return k.length < 10 ? undefined : crm().prospects.find(p => chaveTel(p.telefone) === k || (p.outros_telefones || []).includes(k)); };
const lojaDoNome = (loja, cidade, uf) => { const k = chaveLoja(loja), c = chaveLoja(cidade); return !k || !c ? undefined : crm().prospects.find(p => p.uf === uf && chaveLoja(p.loja) === k && chaveLoja(p.cidade) === c && (eu().papel === 'admin' || !p.vendedora_id || p.vendedora_id === eu().id)); };
const novaLig = () => ({ telefone: '', loja: '', comprador: '', cidade: '', uf: 'SP', email: '', resultado: '', tratativa: '', retornar_em: '', retornar_hora: '' });
// aviso do formulário: a loja digitada já existe (pelo telefone ou pelo nome e cidade)
function avisoJaExiste(d) {
  const pt = lojaDoTel(d.telefone), ja = d.prospect_id ? prospectDe(d.prospect_id) : pt || lojaDoNome(d.loja, d.cidade, d.uf); if (!ja) return '';
  const l = ligDe(ja.id)[0], porNome = !pt && !d.prospect_id;
  return `<p class="aviso-lig">${d.prospect_id ? 'A ligação vai para o cliente que já existe' : 'Esta loja já está na base'}: <b>${esc(ja.loja)}</b>, ${esc(ja.cidade)}/${esc(ja.uf)}, ${esc(telFmt(ja.telefone))}, ${chipRes(ja.situacao)}${ja.ultima_ligacao ? ` · última ligação em ${dataBR(diaDe(ja.ultima_ligacao))} por ${esc(nomeVend((l || {}).vendedor_id))}` : ''}.
    <button class="linkbtn" data-act="abrir-prospect" data-id="${esc(ja.id)}">Abrir o cliente</button>${porNome ? ` <button class="linkbtn" data-act="lig-nesta" data-id="${esc(ja.id)}">Registrar a ligação neste cliente</button>` : !d.loja ? ` <button class="linkbtn" data-act="lig-usar" data-id="${esc(ja.id)}">Preencher com os dados dela</button>` : ''}</p>`;
}
function avisoCRM() {
  return crm().indisponivel ? `<div class="panel"><p style="margin:0"><b>Falta um passo no banco.</b> Rode o arquivo <b>atualizacao-2.sql</b> no Supabase (SQL Editor, colar tudo, Run) para ligar o registro de ligações.</p></div>` : '';
}
function retornosPendentes(u, soMeus) {
  const hoje = hojeISO();
  return crm().prospects.filter(p => p.proximo_contato && p.proximo_contato <= hoje && !['cliente', 'sem_interesse', 'numero_errado'].includes(p.situacao))
    .filter(p => !soMeus || p.vendedora_id === u.id || (ligDe(p.id)[0] || {}).vendedor_id === u.id)
    .sort((a, b) => (a.proximo_contato + (a.proximo_hora || '99')) < (b.proximo_contato + (b.proximo_hora || '99')) ? -1 : 1);
}
// bolinha vermelha do menu Ligações: o mesmo número da lista "Retornos para hoje e atrasados"
function seloLig(u) {
  const n = u && ['admin', 'vendedor'].includes(u.papel) ? retornosPendentes(u, u.papel !== 'admin').length : 0;
  return n ? `<span class="badge verm" aria-label="${n} ${n === 1 ? 'retorno pendente' : 'retornos pendentes'}">${n}</span>` : '';
}
function atualizarSeloLig() {                                          // troca só a bolinha, sem mexer na tela de quem está digitando
  const b = $('.side [data-view=ligacoes]'); if (!b) return;
  const s = $('.badge', b); if (s) s.remove();
  b.insertAdjacentHTML('beforeend', seloLig(eu()));
}
// o menu Ligações abre direto na lista quando há retorno pendente
function irRetornos() { const l = $('#retornosLig'); if (l && l.dataset.n !== '0') l.scrollIntoView(); }
// uma linha por cliente: a ligação mais recente dele na lista; as outras ficam no histórico (abrir o cliente)
const linhaLig = (l, mostraVend, todas = [l]) => { const p = prospectDe(l.prospect_id) || {}, h = ligDe(l.prospect_id), depois = h[0] && h[0].id !== l.id; return `<tr><td>${dataBR(diaDe(l.feita_em))}<div class="note">${horaDe(l.feita_em)}</div></td>
  <td><button class="linkbtn" data-act="abrir-prospect" data-id="${esc(l.prospect_id)}"><b>${esc(p.loja || '—')}</b></button><div class="note">${esc(p.comprador || '')}${p.comprador ? ' · ' : ''}${esc(telFmt(p.telefone || ''))}</div>${h.length > 1 ? `<div class="note">${h.length} ligações no histórico</div>` : ''}</td>
  <td>${esc(p.cidade || '')}${p.uf ? '/' + esc(p.uf) : ''}</td>${mostraVend ? `<td>${esc(nomeVend(l.vendedor_id))}</td>` : ''}
  <td>${chipRes(l.resultado)}${l.retornar_em ? `<div class="note">Retornar ${dataBR(l.retornar_em)}${l.retornar_hora ? ' às ' + l.retornar_hora.slice(0, 5) : ''}</div>` : ''}${depois ? `<div class="note">Ligação mais nova em ${dataBR(diaDe(h[0].feita_em))}: ${chipRes(h[0].resultado)}</div>` : ''}</td><td class="trat">${esc(l.tratativa)}${todas.filter(x => x.prospect_id === l.prospect_id).map(orcLink).join('')}</td></tr>`; };
const orcLink = l => orcs().filter(o => o.ligacao_id === l.id).map(o => `<div class="note"><button class="linkbtn" data-act="abrir-orc" data-id="${esc(o.id)}">Orçamento nº ${esc(o.numero)}</button> · ${brl(totalOrc(o))} · ${esc(SIT_ORC[o.situacao][0])}</div>`).join('');

/* ---------- tela: Ligações ---------- */
function vLigacoes(u) {
  if (ui.ligTela === 'leads' && leadsOk()) return vLeads(u);
  const d = ui.lig || (ui.lig = novaLig()), adm = u.papel === 'admin';
  const soMeus = !adm, ret = retornosPendentes(u, soMeus), hoje = hojeISO();
  const minhas = ultimas(crm().ligacoes.filter(l => adm || l.vendedor_id === u.id)).slice(0, 40);
  const hojeN = crm().ligacoes.filter(l => l.vendedor_id === u.id && diaDe(l.feita_em) === hoje).length;
  const campo = (k, t, extra = '') => `<label class="field"><span>${t}</span><input id="lg-${k}" data-lg="${k}" value="${esc(d[k])}" ${extra}></label>`;
  return `<h1>Ligações</h1><p class="sub">Registre cada ligação. A loja entra sozinha na base de possíveis clientes. ${!adm && regiaoDe(u.id) ? `Se ela for da região de outra vendedora, o retorno vai para ela e a ligação fica no seu nome. Sua região: ${esc(regiaoDe(u.id))}. ` : ''}Você fez ${hojeN} ${hojeN === 1 ? 'ligação' : 'ligações'} hoje.</p>
  ${abasLig()}
  ${avisoCRM()}
  <div class="panel"><h2>Registrar ligação</h2>
    <div class="grid3">${campo('telefone', 'Telefone da loja (com DDD)', 'inputmode="tel" autocomplete="off" placeholder="(17) 99999-9999"')}${campo('loja', 'Nome da loja')}${campo('comprador', 'Nome do comprador')}</div>
    <div id="lgJa">${avisoJaExiste(d)}</div>
    <div class="grid-lig">${campo('cidade', 'Cidade')}<label class="field"><span>UF</span><select id="lg-uf" data-lg="uf">${UFS.map(x => `<option ${x === d.uf ? 'selected' : ''}>${x}</option>`).join('')}</select></label>${campo('email', 'E-mail (opcional)', 'type="email"')}</div>
    <fieldset class="res"><legend>Resultado da ligação</legend>${Object.entries(RESULTADOS).map(([k, [t]]) => `<label class="opt-res"><input type="radio" name="lgres" value="${k}" data-lg="resultado" ${d.resultado === k ? 'checked' : ''}> ${t}</label>`).join('')}</fieldset>
    <label class="field"><span>Tratativa: o que foi conversado</span><textarea id="lg-tratativa" data-lg="tratativa" rows="3" placeholder="Ex.: falou com o João, pediu tabela de fogões industriais, vai ver com o sócio.">${esc(d.tratativa)}</textarea></label>
    <div class="grid-ret" style="margin-top:10px"><label class="field"><span id="lgRetRot">${rotRetorno(d.resultado)}</span><input id="lg-retornar_em" type="date" data-lg="retornar_em" value="${esc(d.retornar_em)}" min="${hoje}"></label>
      <label class="field"><span>Às (hora que o cliente pediu)${d.retornar_em ? ' *' : ''}</span><input id="lg-retornar_hora" type="time" data-lg="retornar_hora" value="${esc(d.retornar_hora)}"></label>
      <p class="note" style="align-self:end;margin:0 0 8px">🔔 No dia marcado, a loja aparece aqui embaixo, em "Retornos para hoje e atrasados".</p></div>
    ${crm().orcIndisponivel ? avisoOrc() : d.orc ? `<div class="orc-box" id="orcLig"><div class="galtop" style="margin:0 0 10px"><h3 style="margin:0">Orçamento desta ligação</h3><button class="linkbtn" data-act="lig-orc-tirar">Tirar o orçamento</button></div>${orcEditor(d.orc, 'lig', false)}</div>`
      : `<div class="bar" style="margin:12px 0 0"><button class="btn ghost sm" data-act="lig-orc">+ Adicionar orçamento</button><span class="note">Monte o orçamento com os itens que a loja pediu.</span></div>`}
    <p class="err" role="alert" id="lgErro" ${ui.ligErro ? '' : 'hidden'}>${esc(ui.ligErro || '')}</p>
    <div class="bar" style="margin:12px 0 0"><button class="btn" data-act="lig-salvar">${d.orc ? 'Salvar ligação e orçamento' : 'Salvar ligação'}</button><button class="btn ghost" data-act="lig-limpar">Limpar</button></div></div>
  <div class="panel" id="retornosLig" data-n="${ret.length}"><div class="galtop" style="margin:0 0 10px"><h2 style="margin:0">Retornos para hoje e atrasados (${ret.length})</h2>
    </div>
    ${ret.length ? `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Retornar</th><th>Loja</th><th>Cidade</th><th>Situação</th>${adm ? '<th>Vendedora</th>' : ''}<th>Última tratativa</th></tr></thead><tbody>
      ${ret.map(p => `<tr><td>${p.proximo_contato < hoje ? `<span class="chip bad">${dataBR(p.proximo_contato)}</span>` : '<span class="chip info">Hoje</span>'}${p.proximo_hora ? `<div class="note"><b>às ${p.proximo_hora.slice(0, 5)}</b></div>` : ''}</td>
        <td><button class="linkbtn" data-act="abrir-prospect" data-id="${esc(p.id)}"><b>${esc(p.loja)}</b></button><div class="note">${esc(p.comprador || '')}${p.comprador ? ' · ' : ''}<a href="tel:+55${esc(p.telefone)}">${esc(telFmt(p.telefone))}</a></div></td>
        <td>${esc(p.cidade)}/${esc(p.uf)}</td><td>${chipRes(p.situacao)}</td>${adm ? `<td>${esc(donaDe(p))}</td>` : ''}<td class="trat">${esc((ligDe(p.id)[0] || {}).tratativa || '')}${ligDe(p.id)[0] && ligDe(p.id)[0].vendedor_id !== (adm ? p.vendedora_id : u.id) ? `<div class="note">Registrada por ${esc(nomeVend(ligDe(p.id)[0].vendedor_id))}</div>` : ''}</td></tr>`).join('')}</tbody></table></div>`
      : '<p class="note" style="margin:0">Nenhum retorno pendente.</p>'}</div>
  ${painelOrcs(u)}
  <div class="panel"><h2>${adm ? 'Últimas ligações da equipe' : 'Minhas últimas ligações'}</h2>
    ${minhas.length ? `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Data</th><th>Loja</th><th>Cidade</th>${adm ? '<th>Vendedor</th>' : ''}<th>Resultado</th><th>Tratativa</th></tr></thead><tbody>${minhas.map(l => linhaLig(l, adm, crm().ligacoes.filter(x => adm || x.vendedor_id === u.id))).join('')}</tbody></table></div>`
      : '<p class="note" style="margin:0">Nenhuma ligação registrada ainda.</p>'}</div>`;
}

/* ---------- tela: Possíveis clientes ---------- */
function filtrarProspects() {
  const f = ui.pcF || (ui.pcF = { busca: '', uf: '', cidade: '', situacao: '', vendedor: '', retorno: false });
  const q = f.busca.trim().toLowerCase(), qd = soDig(f.busca), hoje = hojeISO();
  return crm().prospects.filter(p => (!f.uf || p.uf === f.uf) && (!f.cidade || p.cidade.toLowerCase() === f.cidade.toLowerCase()) && (!f.situacao || p.situacao === f.situacao)
    && (!f.vendedor || (f.vendedor === 'sem' ? !p.vendedora_id : p.vendedora_id === f.vendedor))
    && (!f.origem || (f.origem === 'leads') === ehLead(p))
    && (!f.retorno || (p.proximo_contato && p.proximo_contato <= hoje))
    && (!q || (p.loja + ' ' + (p.comprador || '') + ' ' + p.cidade + ' ' + (p.email || '')).toLowerCase().includes(q) || (qd.length >= 4 && [p.telefone, ...(p.outros_telefones || [])].some(x => x.includes(qd)))));
}
function vClientes(u) {
  const f = ui.pcF || (ui.pcF = { busca: '', uf: '', cidade: '', situacao: '', vendedor: '', retorno: false }), adm = u.papel === 'admin';
  const todos = crm().prospects, lista = filtrarProspects().sort((a, b) => (a.cidade.localeCompare(b.cidade, 'pt-BR') || a.loja.localeCompare(b.loja, 'pt-BR')));
  const ufs = [...new Set(todos.map(p => p.uf))].sort(), cidades = [...new Set(todos.filter(p => !f.uf || p.uf === f.uf).map(p => p.cidade))].sort((a, b) => a.localeCompare(b, 'pt-BR'));
  const porCidade = new Map(); lista.forEach(p => { const k = p.cidade + '/' + p.uf; porCidade.set(k, (porCidade.get(k) || 0) + 1); });
  const porSit = Object.keys(SITUACOES).map(k => [k, lista.filter(p => p.situacao === k).length]).filter(x => x[1]);
  const vends = state.usuarios.filter(x => todos.some(p => p.vendedora_id === x.id) || regiaoDe(x.id)), semReg = todos.filter(p => !p.vendedora_id).length;
  return `<h1>Possíveis clientes</h1><p class="sub">${!adm && regiaoDe(u.id) ? `Lojas da sua região: ${esc(regiaoDe(u.id))}.` : 'Todas as lojas que a equipe já procurou, com telefone, comprador, cidade, situação e o histórico de cada ligação.'}</p>
  ${adm && vends.length ? `<p class="note" id="pcRegioes">Por região: ${vends.map(x => `<b>${esc(x.nome)}</b> ${todos.filter(p => p.vendedora_id === x.id).length}`).join(' · ')} · Sem região: ${semReg}</p>` : ''}
  ${avisoCRM()}
  <div class="bar"><input class="inp" style="width:min(18rem,100%)" type="search" id="pcBusca" placeholder="Buscar loja, comprador ou telefone" value="${esc(f.busca)}" aria-label="Buscar">
    <select class="inp" style="width:auto" data-chg="pc-f" data-k="uf" aria-label="Estado"><option value="">Todos os estados</option>${ufs.map(x => `<option ${x === f.uf ? 'selected' : ''}>${x}</option>`).join('')}</select>
    <select class="inp" style="width:auto" data-chg="pc-f" data-k="cidade" aria-label="Cidade"><option value="">Todas as cidades</option>${cidades.map(x => `<option ${x === f.cidade ? 'selected' : ''}>${esc(x)}</option>`).join('')}</select>
    <select class="inp" style="width:auto" data-chg="pc-f" data-k="situacao" aria-label="Situação"><option value="">Todas as situações</option>${Object.entries(SITUACOES).map(([k, [t]]) => `<option value="${k}" ${k === f.situacao ? 'selected' : ''}>${t}</option>`).join('')}</select>
    ${adm ? `<select class="inp" style="width:auto" data-chg="pc-f" data-k="vendedor" aria-label="Vendedora da região"><option value="">Todas as regiões</option>${vends.map(x => `<option value="${esc(x.id)}" ${x.id === f.vendedor ? 'selected' : ''}>Região de ${esc(x.nome)}</option>`).join('')}<option value="sem" ${f.vendedor === 'sem' ? 'selected' : ''}>Sem região</option></select>` : ''}
    ${todos.some(ehLead) ? `<select class="inp" style="width:auto" data-chg="pc-f" data-k="origem" aria-label="Origem"><option value="">Todas as origens</option><option value="leads" ${f.origem === 'leads' ? 'selected' : ''}>Busca de leads</option><option value="outras" ${f.origem === 'outras' ? 'selected' : ''}>Cadastradas pela equipe</option></select>` : ''}
    <label class="check"><input type="checkbox" data-chg="pc-f" data-k="retorno" ${f.retorno ? 'checked' : ''}> Com retorno vencendo</label>
    <button class="btn ghost sm" data-act="pc-csv">Baixar planilha</button></div>
  <p class="note">${lista.length} de ${todos.length} ${todos.length === 1 ? 'loja' : 'lojas'}${porSit.length ? ' · ' + porSit.map(([k, n]) => `${SITUACOES[k][0]}: ${n}`).join(' · ') : ''}</p>
  ${porCidade.size > 1 ? `<div class="cidades">${[...porCidade.entries()].sort((a, b) => b[1] - a[1]).slice(0, 24).map(([c, n]) => `<button class="chip" data-act="pc-cidade" data-c="${esc(c)}">${esc(c)} <b>${n}</b></button>`).join('')}</div>` : ''}
  ${lista.length ? `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Loja</th><th>Telefone</th><th>Cidade</th>${adm ? '<th>Vendedora</th>' : ''}<th>Situação</th><th>Última ligação</th><th>Retornar</th><th class="num">Ligações</th></tr></thead><tbody>
    ${lista.map(p => { const ls = ligDe(p.id); return `<tr><td><button class="linkbtn" data-act="abrir-prospect" data-id="${esc(p.id)}"><b>${esc(p.loja)}</b></button>${p.comprador ? `<div class="note">${esc(p.comprador)}</div>` : ''}${ehLead(p) ? `<div class="note">Busca de leads · ${esc(nichosTxt(p.nichos))} · ${dataBR(diaDe(p.importado_em))}</div>` : ''}</td>
      <td><a href="tel:+55${esc(p.telefone)}">${esc(telFmt(p.telefone))}</a> <a class="note" href="https://wa.me/55${esc(p.telefone)}" target="_blank" rel="noopener">WhatsApp</a></td>
      <td>${esc(p.cidade)}/${esc(p.uf)}</td>${adm ? `<td>${esc(donaDe(p))}</td>` : ''}<td>${chipRes(p.situacao)}</td>
      <td>${p.ultima_ligacao ? `${dataBR(diaDe(p.ultima_ligacao))}<div class="note">${esc(nomeVend((ls[0] || {}).vendedor_id))}</div>` : '—'}</td>
      <td>${p.proximo_contato ? (p.proximo_contato < hojeISO() ? `<span class="chip bad">${dataBR(p.proximo_contato)}</span>` : dataBR(p.proximo_contato)) + (p.proximo_hora ? ` <span class="note">às ${p.proximo_hora.slice(0, 5)}</span>` : '') : '—'}</td><td class="num">${ls.length}</td></tr>`; }).join('')}
  </tbody></table></div>` : `<div class="panel"><p class="note" style="margin:0">${todos.length ? 'Nenhuma loja com esses filtros.' : 'A base começa a ser montada com a primeira ligação registrada.'}</p></div>`}`;
}
function dProspect(dr, u) {
  const p = prospectDe(dr.id); if (!p) return '';
  if (lojaDeFora(p.id)) return `<h2 class="dt">${esc(p.loja)}</h2><p class="note">${esc(p.cidade)}/${esc(p.uf)}</p><p>Esta loja é da região de <b>${esc(donaDe(p))}</b>. A ficha e o retorno ficam com ela. Aqui aparece só o que você registrou.</p>
    <h3>Minhas ligações</h3>${ligDe(p.id).length ? `<ol class="hist">${ligDe(p.id).map(l => `<li><div><b>${dataBR(diaDe(l.feita_em))} ${horaDe(l.feita_em)}</b> · ${chipRes(l.resultado)}</div><p>${esc(l.tratativa)}</p>${orcLink(l)}</li>`).join('')}</ol>` : '<p class="note">Nenhuma ligação sua.</p>'}
    <div class="foot"><button class="btn ghost" data-act="fechar">Fechar</button></div>`;
  const d = dr.draft || (dr.draft = { loja: p.loja, comprador: p.comprador || '', telefone: telFmt(p.telefone), cidade: p.cidade, uf: p.uf, email: p.email || '', observacoes: p.observacoes || '', proximo_contato: p.proximo_contato || '', proximo_hora: (p.proximo_hora || '').slice(0, 5) });
  const ls = ligDe(p.id), adm = u.papel === 'admin';
  const campo = (k, t, extra = '') => `<label class="field"><span>${t}</span><input data-pd="${k}" value="${esc(d[k])}" ${extra}></label>`;
  return `<h2 class="dt">${esc(p.loja)}</h2><p class="note">${chipRes(p.situacao)} · ${esc(p.cidade)}/${esc(p.uf)} · cadastrada em ${dataBR(diaDe(p.criado_em))} por ${esc(nomeVend(p.criado_por))}${(crm().regioes || []).length ? ` · região: ${esc(donaDe(p))}` : ''}</p>
  ${ehLead(p) ? `<p class="note">Origem: Busca de leads, importada em ${dataBR(diaDe(p.importado_em))} · ${esc(nichosTxt(p.nichos))}${p.endereco ? ` · ${esc(p.endereco)}` : ''} · <a href="${esc(mapaGoogle({ nome: p.loja, endereco: p.endereco }, p))}" target="_blank" rel="noopener">Ver no Google Maps</a></p>` : ''}
  <div class="bar"><a class="btn sm" href="tel:+55${esc(p.telefone)}">Ligar ${esc(telFmt(p.telefone))}</a><a class="btn ghost sm" href="https://wa.me/55${esc(p.telefone)}" target="_blank" rel="noopener">WhatsApp</a>${(p.outros_telefones || []).map(x => `<a class="btn ghost sm" href="tel:+55${esc(x)}">Ligar ${esc(telFmt(x))}</a>`).join('')}
    <button class="btn ghost sm" data-act="lig-desta" data-id="${esc(p.id)}">Registrar nova ligação</button></div>
  <h3>Histórico (${ls.length} ${ls.length === 1 ? 'ligação' : 'ligações'})</h3>
  ${ls.length ? `<ol class="hist">${ls.map(l => `<li><div><b>${dataBR(diaDe(l.feita_em))} ${horaDe(l.feita_em)}</b> · ${esc(nomeVend(l.vendedor_id))} · ${chipRes(l.resultado)}${l.retornar_em ? ` · retornar ${dataBR(l.retornar_em)}${l.retornar_hora ? ' às ' + l.retornar_hora.slice(0, 5) : ''}` : ''}
    ${adm ? `<button class="linkbtn" data-act="lig-apagar" data-id="${esc(l.id)}" data-confirm="Confirmar: apagar ligação">Apagar</button>` : ''}</div><p>${esc(l.tratativa)}</p>${orcLink(l)}</li>`).join('')}</ol>` : '<p class="note">Nenhuma ligação ainda.</p>'}
  ${crm().orcIndisponivel ? '' : `<div class="galtop" style="margin:14px 0 8px"><h3 style="margin:0">Orçamentos (${orcsDe(p.id).length})</h3><button class="btn ghost sm" data-act="orc-novo" data-id="${esc(p.id)}">Novo orçamento</button></div>
  ${orcsDe(p.id).length ? tabelaOrcs(orcsDe(p.id), false) : '<p class="note">Nenhum orçamento para esta loja.</p>'}`}
  <h3>Dados da loja</h3>
  <div class="grid2">${campo('loja', 'Nome da loja')}${campo('comprador', 'Comprador')}${campo('telefone', 'Telefone', 'inputmode="tel"')}${campo('email', 'E-mail', 'type="email"')}${campo('cidade', 'Cidade')}
    <label class="field"><span>UF</span><select data-pd="uf">${UFS.map(x => `<option ${x === d.uf ? 'selected' : ''}>${x}</option>`).join('')}</select></label>
    <label class="field"><span>Próximo contato (dia)</span><input type="date" data-pd="proximo_contato" value="${esc(d.proximo_contato)}"></label>
    <label class="field"><span>Hora do próximo contato</span><input type="time" data-pd="proximo_hora" value="${esc(d.proximo_hora)}"></label></div>
  <p class="note" style="margin:6px 0 0">🔔 No dia marcado, a loja aparece na tela Ligações, em "Retornos para hoje e atrasados".</p>
  <label class="field" style="margin-top:10px"><span>Observações</span><textarea data-pd="observacoes" rows="3">${esc(d.observacoes)}</textarea></label>
  <p class="err" role="alert" ${dr.erro ? '' : 'hidden'}>${esc(dr.erro || '')}</p>
  <div class="foot"><button class="btn" data-act="prospect-salvar">Salvar dados</button><button class="btn ghost" data-act="fechar">Fechar</button>
    ${adm ? `<button class="btn danger" data-act="prospect-apagar" data-confirm="Confirmar: apagar loja e histórico">Apagar loja</button>` : ''}</div>`;
}

/* ---------- tela: Relatório de ligações (administração) ---------- */
const PER_LIG = [['hoje', 'Hoje'], ['ontem', 'Ontem'], ['semana', 'Esta semana'], ['7', 'Últimos 7 dias'], ['mes', 'Este mês'], ['anterior', 'Mês passado'], ['30', 'Últimos 30 dias'], ['tudo', 'Desde o início']];
function faixaLig(k) {
  const h = hojeISO(), dow = (new Date(h + 'T12:00:00').getDay() + 6) % 7;      // segunda = 0
  if (k === 'hoje') return [h, h];
  if (k === 'ontem') { const o = somaDias(h, -1); return [o, o]; }
  if (k === 'semana') return [somaDias(h, -dow), h];
  if (k === '7') return [somaDias(h, -6), h];
  if (k === '30') return [somaDias(h, -29), h];
  return intervalo(k);
}
// clientes: cada um conta uma vez, pela ligação mais recente dele no período (os filtros de vendedor e resultado olham para ela).
// ligs: todas as ligações feitas, para contar o trabalho da equipe
function dadosRelatorio() {
  const r = ui.relLig || (ui.relLig = { per: 'semana', vendedor: '', resultado: '', cidade: '' }), [de, ate] = faixaLig(r.per);
  const base = crm().ligacoes.filter(l => { const d = diaDe(l.feita_em), p = prospectDe(l.prospect_id) || {}; return d >= de && d <= ate && (!r.cidade || (p.cidade + '/' + p.uf) === r.cidade); });
  const comRes = ultimas(base).filter(l => !r.resultado || l.resultado === r.resultado), ids = new Set(comRes.map(l => l.prospect_id));
  return { base, clientes: comRes.filter(l => !r.vendedor || l.vendedor_id === r.vendedor), ligs: base.filter(l => ids.has(l.prospect_id) && (!r.vendedor || l.vendedor_id === r.vendedor)) };
}
function vRelLig(u) {
  if (u.papel !== 'admin') return '';
  const r = ui.relLig || (ui.relLig = { per: 'semana', vendedor: '', resultado: '', cidade: '' }), [de, ate] = faixaLig(r.per), { base, clientes: cl, ligs: ls } = dadosRelatorio(), hoje = hojeISO();
  const lojasL = new Set(ls.map(l => l.prospect_id)), novosT = crm().prospects.filter(p => { const d = diaDe(p.criado_em); return d >= de && d <= ate; }), novos = novosT.filter(p => !ehLead(p)), nLeads = novosT.length - novos.length;
  const conta = k => cl.filter(l => l.resultado === k).length, atras = retornosPendentes(u, false).filter(p => p.proximo_contato < hoje).length;
  const atend = ls.filter(l => !['nao_atendeu', 'numero_errado'].includes(l.resultado)).length;
  const tile = (rot, v, sub) => `<div class="tile"><span class="t-rot">${rot}</span><b class="t-val">${v}</b><span class="t-sub">${sub}</span></div>`;
  const pct = (a, b) => b ? Math.round(a / b * 100) + '%' : '—';
  const vends = state.usuarios.filter(x => x.papel === 'vendedor' || x.papel === 'admin');
  const porVend = vends.map(v => { const x = ls.filter(l => l.vendedor_id === v.id), xc = cl.filter(l => l.vendedor_id === v.id); return { v, n: x.length, lojas: new Set(x.map(l => l.prospect_id)).size, ...Object.fromEntries(Object.keys(RESULTADOS).map(k => [k, xc.filter(l => l.resultado === k).length])) }; }).filter(x => x.n || x.v.papel === 'vendedor').sort((a, b) => b.n - a.n);
  const pc = new Map(); ls.forEach(l => { const p = prospectDe(l.prospect_id); if (!p) return; const k = p.cidade + '/' + p.uf, o = pc.get(k) || { n: 0, lojas: new Set(), int: 0, cli: 0 }; o.n++; o.lojas.add(p.id); pc.set(k, o); });
  cl.forEach(l => { const p = prospectDe(l.prospect_id), o = p && pc.get(p.cidade + '/' + p.uf); if (!o) return; if (l.resultado === 'interessado') o.int++; if (l.resultado === 'cliente') o.cli++; });
  const dias = []; if (r.per !== 'tudo') for (let d = de; d <= ate && dias.length < 62; d = somaDias(d, 1)) dias.push(d);
  const porDia = dias.map(d => [d, ls.filter(l => diaDe(l.feita_em) === d).length]), maxD = Math.max(1, ...porDia.map(x => x[1]));
  const cidadesTodas = [...new Set(crm().prospects.map(p => p.cidade + '/' + p.uf))].sort((a, b) => a.localeCompare(b, 'pt-BR'));
  return `<h1>Relatório de ligações</h1><p class="sub">Controle de tudo o que a equipe está ligando e tratando, por dia, semana e mês.</p>
  ${avisoCRM()}
  <div class="bar"><select class="inp" style="width:auto" data-chg="rel-f" data-k="per" aria-label="Período">${PER_LIG.map(([k, t]) => `<option value="${k}" ${k === r.per ? 'selected' : ''}>${t}</option>`).join('')}</select>
    <select class="inp" style="width:auto" data-chg="rel-f" data-k="vendedor" aria-label="Vendedor"><option value="">Todos os vendedores</option>${vends.map(x => `<option value="${esc(x.id)}" ${x.id === r.vendedor ? 'selected' : ''}>${esc(x.nome)}</option>`).join('')}</select>
    <select class="inp" style="width:auto" data-chg="rel-f" data-k="resultado" aria-label="Resultado"><option value="">Todos os resultados</option>${Object.entries(RESULTADOS).map(([k, [t]]) => `<option value="${k}" ${k === r.resultado ? 'selected' : ''}>${t}</option>`).join('')}</select>
    <select class="inp" style="width:auto" data-chg="rel-f" data-k="cidade" aria-label="Cidade"><option value="">Todas as cidades</option>${cidadesTodas.map(x => `<option ${x === r.cidade ? 'selected' : ''}>${esc(x)}</option>`).join('')}</select>
    <button class="btn ghost sm" data-act="rel-csv">Baixar planilha</button><button class="btn ghost sm" data-act="rel-csv" data-todas="1">Baixar histórico completo</button></div>
  <p class="note">${r.per === 'tudo' ? 'Todas as ligações' : de === ate ? `Ligações de ${dataBR(de)}` : `Ligações de ${dataBR(de)} a ${dataBR(ate)}`}</p>
  <div class="tiles" id="relTiles">
    ${tile('Ligações', ls.length, `${lojasL.size} ${lojasL.size === 1 ? 'loja' : 'lojas'} diferentes`)}
    ${tile('Atendidas', atend, `${pct(atend, ls.length)} das ligações`)}
    ${tile('Interessados', conta('interessado'), `${conta('retornar')} pediram retorno`)}
    ${tile('Viraram clientes', conta('cliente'), `${pct(conta('cliente'), lojasL.size)} das lojas contatadas`)}
    ${tile('Lojas novas na base', novos.length, `${nLeads ? `mais ${nLeads} da busca de leads · ` : ''}${crm().prospects.length} no total`)}
    ${tile('Retornos atrasados', atras, 'de toda a equipe, hoje')}
  </div>
  ${dias.length > 1 ? `<div class="panel"><h2>Ligações por dia</h2><div class="barras">${porDia.map(([d, n]) => `<div class="bdia" title="${dataBR(d)}: ${n}"><span class="bn">${n || ''}</span><i style="height:${Math.round(n / maxD * 100)}%"></i><span class="bd">${d.slice(8)}/${d.slice(5, 7)}</span></div>`).join('')}</div></div>` : ''}
  <div class="panel" id="relVend"><h2>Por vendedor</h2><p class="note" style="margin:0 0 10px">"Ligações" conta todas as que foram feitas. Nos resultados, cada cliente conta uma vez, pela ligação mais recente dele e para quem a fez.</p><div class="tbl-wrap"><table class="tbl"><thead><tr><th>Vendedor</th><th class="num">Ligações</th><th class="num">Lojas</th>${Object.values(RESULTADOS).map(([t]) => `<th class="num">${t}</th>`).join('')}</tr></thead><tbody>
    ${porVend.map(x => `<tr><td><b>${esc(x.v.nome)}</b></td><td class="num">${x.n}</td><td class="num">${x.lojas}</td>${Object.keys(RESULTADOS).map(k => `<td class="num">${x[k]}</td>`).join('')}</tr>`).join('')}
  </tbody></table></div></div>
  ${pc.size ? `<div class="panel" id="relCid"><h2>Por cidade</h2><div class="tbl-wrap"><table class="tbl"><thead><tr><th>Cidade</th><th class="num">Ligações</th><th class="num">Lojas</th><th class="num">Interessados</th><th class="num">Viraram clientes</th></tr></thead><tbody>
    ${[...pc.entries()].sort((a, b) => b[1].n - a[1].n).map(([c, o]) => `<tr><td>${esc(c)}</td><td class="num">${o.n}</td><td class="num">${o.lojas.size}</td><td class="num">${o.int}</td><td class="num">${o.cli}</td></tr>`).join('')}
  </tbody></table></div></div>` : ''}
  ${relLeads(de, ate, r)}
  ${relOrcs(de, ate, r)}
  <div class="panel" id="relLista"><h2>Todas as ligações do período (${cl.length} ${cl.length === 1 ? 'cliente' : 'clientes'})</h2>
    <p class="note" style="margin:0 0 10px">Cada cliente aparece uma vez, com a ligação mais recente. Clique no nome para ver o histórico completo.</p>
    ${cl.length ? `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Data</th><th>Loja</th><th>Cidade</th><th>Vendedor</th><th>Resultado</th><th>Tratativa</th></tr></thead><tbody>${cl.slice(0, 300).map(l => linhaLig(l, true, base)).join('')}</tbody></table></div>${cl.length > 300 ? '<p class="note">Mostrando os 300 mais recentes. A planilha traz todos.</p>' : ''}` : '<p class="note" style="margin:0">Nenhuma ligação neste período.</p>'}</div>`;
}

/* ---------- planilha (abre no Excel) ---------- */
function baixarCSV(nome, linhas) {
  const csv = '﻿' + linhas.map(l => l.map(v => { const s = String(v == null ? '' : v); return /[";\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; }).join(';')).join('\r\n');
  const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' })), a = document.createElement('a');
  a.href = url; a.download = nome; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 4000);
}

/* ---------- ações ---------- */
Object.assign(acts, {
  'lig-limpar': () => { ui.lig = novaLig(); ui.ligErro = ''; renderApp(); },
  'lig-usar': e => { const p = prospectDe(e.dataset.id); if (!p) return; Object.assign(ui.lig, { loja: p.loja, comprador: p.comprador || '', cidade: p.cidade, uf: p.uf, email: p.email || '' }); renderApp(); const t = $('#lg-tratativa'); if (t) t.focus(); },
  'lig-nesta': e => { const p = prospectDe(e.dataset.id); if (!p) return; Object.assign(ui.lig, { prospect_id: p.id, loja: p.loja, comprador: ui.lig.comprador || p.comprador || '', cidade: p.cidade, uf: p.uf, email: ui.lig.email || p.email || '' }); ui.ligErro = ''; renderApp(); const t = $('#lg-tratativa'); if (t) t.focus(); },
  'lig-desta': e => { const p = prospectDe(e.dataset.id); if (!p) return;
    if (ui.lig && (ui.lig.tratativa || ui.lig.resultado) && !lojaDoTel(ui.lig.telefone) && lojaDoNome(ui.lig.loja, ui.lig.cidade, ui.lig.uf) === p) { fecharDrawer(); ui.view = 'ligacoes'; ui.ligTela = ''; return acts['lig-nesta'](e); }      // veio do aviso de loja repetida: o que já foi digitado continua
    ui.lig = { ...novaLig(), telefone: telFmt(p.telefone), loja: p.loja, comprador: p.comprador || '', cidade: p.cidade, uf: p.uf, email: p.email || '' }; ui.ligErro = ''; fecharDrawer(); ui.view = 'ligacoes'; ui.ligTela = ''; renderApp(); scrollTo(0, 0); const t = $('#lg-tratativa'); if (t) t.focus(); },
  'lig-salvar': async () => {
    const u = eu(); if (!podeCRM(u) || ui.ocupado) return;
    const d = ui.lig, tel = soDig(d.telefone).replace(/^55(?=\d{10,11}$)/, ''), erro = m => { ui.ligErro = m; renderApp(); const x = $('#lgErro'); if (x) x.scrollIntoView({ block: 'center' }); };
    if (tel.length < 10 || tel.length > 11) return erro('Informe o telefone com DDD (10 ou 11 números).');
    if (d.loja.trim().length < 2) return erro('Informe o nome da loja.');
    if (d.cidade.trim().length < 2) return erro('Informe a cidade.');
    if (!d.resultado) return erro('Escolha o resultado da ligação.');
    if (!d.tratativa.trim()) return erro('Escreva a tratativa: o que foi conversado.');
    if (d.retornar_hora && !d.retornar_em) return erro('Informe também o dia do retorno.');
    if (d.retornar_em && !d.retornar_hora) return erro('Informe a hora do retorno (a hora que o cliente pediu para ligar).');
    if (d.retornar_em && new Date(`${d.retornar_em}T${d.retornar_hora}:00`) < Date.now()) return erro('A data e a hora do retorno já passaram.');
    if (pedeRetorno(d.resultado) && !d.retornar_em) return erro(d.resultado === 'nao_atendeu' ? 'Não atendeu: informe o dia e a hora para ligar de novo.' : 'Informe quando retornar.');
    const ja = !d.prospect_id && !lojaDoTel(tel) && lojaDoNome(d.loja, d.cidade, d.uf);
    if (ja) { erro('Esta loja já existe na lista. Abri o cliente: confira e clique em "Registrar nova ligação" para continuar nele.'); ui.drawer = { tipo: 'prospect', id: ja.id }; return renderDrawer(); }
    if (d.orc) { const m = problemaOrc(d.orc); if (m) { if (/motivo/.test(m)) d.orc.aba = 'motivo'; return erro('Orçamento: ' + m); } }
    ui.ocupado = true; const bt = $('[data-act=lig-salvar]'); if (bt) { bt.disabled = true; bt.textContent = 'Salvando…'; }
    try {
      const { orc, ...lig } = d, r = await API.registrarLigacao({ ...lig, telefone: tel }); ui.lig = novaLig(); ui.ligErro = '';
      if (orc) {
        try { const o = await API.salvarOrcamento({ ...corpoOrc(orc), prospect_id: r.prospect_id, ligacao_id: r.ligacao_id }); renderApp(); toast(avisoRegiao(r, u, `Ligação registrada com o orçamento nº ${o.numero}.`)); }
        catch (err) { renderApp(); ui.drawer = { tipo: 'orcamento', draft: { ...orc, prospect_id: r.prospect_id, ligacao_id: r.ligacao_id }, erro: 'A ligação foi salva, mas o orçamento não: ' + msgErro(err) }; renderDrawer(); }
        return;
      }
      renderApp(); toast(avisoRegiao(r, u, 'Ligação registrada.')); const t = $('#lg-telefone'); if (t) t.focus();
    }
    catch (err) { erro(msgErro(err)); } finally { ui.ocupado = false; }
  },
  'abrir-prospect': e => { ui.drawer = { tipo: 'prospect', id: e.dataset.id }; renderDrawer(); },
  'prospect-salvar': async () => {
    const dr = ui.drawer, d = dr.draft, tel = soDig(d.telefone).replace(/^55(?=\d{10,11}$)/, '');
    if (tel.length < 10 || tel.length > 11) { dr.erro = 'Telefone com DDD: 10 ou 11 números.'; return renderDrawer(); }
    if (d.loja.trim().length < 2 || d.cidade.trim().length < 2) { dr.erro = 'Informe o nome da loja e a cidade.'; return renderDrawer(); }
    if (d.proximo_contato && !d.proximo_hora) { dr.erro = 'Informe também a hora do próximo contato.'; return renderDrawer(); }
    try { const r = await API.salvarProspect(dr.id, { loja: d.loja.trim(), comprador: d.comprador.trim() || null, telefone: tel, cidade: d.cidade.trim(), uf: d.uf, email: d.email.trim() || null, observacoes: d.observacoes.trim() || null, proximo_contato: d.proximo_contato || null, proximo_hora: d.proximo_contato ? d.proximo_hora || null : null });
      dr.draft = null; dr.erro = ''; if (r.vejo === false) { fecharDrawer(); renderApp(); } else refresh(); toast(avisoRegiao(r, eu(), 'Dados salvos.')); }
    catch (err) { dr.erro = /duplicate|23505/i.test(err.message + err.code) ? 'Já existe outra loja com este telefone.' : msgErro(err); renderDrawer(); }
  },
  'prospect-apagar': async () => { if (eu().papel !== 'admin') return; const id = ui.drawer.id; try { await API.apagarProspect(id); fecharDrawer(); renderApp(); toast('Loja apagada da base.'); } catch (err) { toast(msgErro(err)); } },
  'lig-apagar': async e => { if (eu().papel !== 'admin') return; try { await API.apagarLigacao(e.dataset.id); refresh(); toast('Ligação apagada.'); } catch (err) { toast(msgErro(err)); } },
  'pc-cidade': e => { const [c, uf] = e.dataset.c.split('/'); Object.assign(ui.pcF, { cidade: c, uf }); renderApp(); },
  'pc-csv': () => baixarCSV('possiveis-clientes.csv', [['Loja', 'Comprador', 'Telefone', 'E-mail', 'Cidade', 'UF', 'Vendedora da região', 'Situação', 'Última ligação', 'Último vendedor', 'Última tratativa', 'Retornar em', 'Ligações', 'Observações', 'Origem', 'Nichos', 'Endereço']]
    .concat(filtrarProspects().map(p => { const l = ligDe(p.id)[0] || {}; return [p.loja, p.comprador, telFmt(p.telefone), p.email, p.cidade, p.uf, donaDe(p), SITUACOES[p.situacao][0], p.ultima_ligacao ? dataBR(diaDe(p.ultima_ligacao)) : '', l.vendedor_id ? nomeVend(l.vendedor_id) : '', l.tratativa, p.proximo_contato ? dataBR(p.proximo_contato) : '', ligDe(p.id).length, p.observacoes, ehLead(p) ? 'Busca de leads' : '', nichosTxt(p.nichos), p.endereco]; }))),
  'rel-csv': e => { const todas = !!e.dataset.todas, d = dadosRelatorio(); baixarCSV(todas ? 'ligacoes-historico.csv' : 'ligacoes.csv', [['Data', 'Hora', 'Vendedor', 'Loja', 'Comprador', 'Telefone', 'Cidade', 'UF', 'Resultado', 'Tratativa', 'Retornar em', ...(todas ? [] : ['Ligações no histórico'])]]
    .concat((todas ? d.ligs : d.clientes).map(l => { const p = prospectDe(l.prospect_id) || {}; return [dataBR(diaDe(l.feita_em)), horaDe(l.feita_em), nomeVend(l.vendedor_id), p.loja, p.comprador, telFmt(p.telefone || ''), p.cidade, p.uf, RESULTADOS[l.resultado][0], l.tratativa, l.retornar_em ? dataBR(l.retornar_em) : '', ...(todas ? [] : [ligDe(l.prospect_id).length])]; }))); }
});
Object.assign(chgs, {
  'lig-meus': e => { ui.ligSoMeus = e.checked; renderApp(); },
  'pc-f': e => { ui.pcF[e.dataset.k] = e.type === 'checkbox' ? e.checked : e.value; if (e.dataset.k === 'uf') ui.pcF.cidade = ''; renderApp(); },
  'rel-f': e => { ui.relLig[e.dataset.k] = e.value; renderApp(); }
});
let tPc = null;
const mostrarJaExiste = () => { const x = $('#lgJa'); if (x) x.innerHTML = avisoJaExiste(ui.lig); };      // troca só o aviso, sem tirar o cursor do campo
document.addEventListener('input', ev => {
  const t = ev.target;
  if (t.dataset && t.dataset.lg && ui.lig) {
    ui.lig[t.dataset.lg] = t.value;
    if (t.dataset.lg === 'telefone') { ui.lig.prospect_id = ''; clearTimeout(tPc); tPc = setTimeout(() => { const pos = t.selectionStart; renderApp(); const i = $('#lg-telefone'); if (i) { i.focus(); try { i.setSelectionRange(pos, pos); } catch (x) { } } }, 400); }
    if (t.dataset.lg === 'loja' || t.dataset.lg === 'cidade') { ui.lig.prospect_id = ''; mostrarJaExiste(); }
  }
  if (t.dataset && t.dataset.pd && ui.drawer && ui.drawer.draft) ui.drawer.draft[t.dataset.pd] = t.value;
  if (t.id === 'pcBusca') { ui.pcF.busca = t.value; clearTimeout(tPc); tPc = setTimeout(() => { renderApp(); const i = $('#pcBusca'); if (i) { i.focus(); i.setSelectionRange(i.value.length, i.value.length); } }, 300); }
});
document.addEventListener('change', ev => { const t = ev.target; if (t.dataset && t.dataset.lg && ui.lig) { ui.lig[t.dataset.lg] = t.value; if (t.dataset.lg === 'uf') mostrarJaExiste(); if (t.dataset.lg === 'resultado' && $('#lgRetRot')) $('#lgRetRot').textContent = rotRetorno(t.value); if (t.dataset.lg === 'uf' && ui.lig.orc && regioes().length) regiaoNaTela(ui.lig.orc, 'lig'); } if (t.dataset && t.dataset.pd && ui.drawer && ui.drawer.draft) ui.drawer.draft[t.dataset.pd] = t.value; });

/* ---------- Buscar leads (dentro de Ligações) ----------
   Procura lojas de uma cidade na base aberta guardada no Supabase, mostra a prévia (nada é salvo) e importa só as
   marcadas para Possíveis clientes. Região, limites e loja repetida são conferidos no servidor (função buscar-leads e banco). */
const NICHOS = { agropecuaria: 'Agropecuária e ração', pet: 'Pet shop', construcao: 'Construção', ferramentas: 'Ferramentas e ferragens', utilidades: 'Utilidades domésticas', moveleiro: 'Moveleiro' };
const ESTADOS = { AC: 'Acre', AL: 'Alagoas', AP: 'Amapá', AM: 'Amazonas', BA: 'Bahia', CE: 'Ceará', DF: 'Distrito Federal', ES: 'Espírito Santo', GO: 'Goiás', MA: 'Maranhão', MT: 'Mato Grosso', MS: 'Mato Grosso do Sul', MG: 'Minas Gerais', PA: 'Pará', PB: 'Paraíba', PR: 'Paraná', PE: 'Pernambuco', PI: 'Piauí', RJ: 'Rio de Janeiro', RN: 'Rio Grande do Norte', RS: 'Rio Grande do Sul', RO: 'Rondônia', RR: 'Roraima', SC: 'Santa Catarina', SP: 'São Paulo', SE: 'Sergipe', TO: 'Tocantins' };
const regiaoExtenso = vid => regiaoDe(vid).replace(/\b[A-Z]{2}\b(?! \d)/g, x => ESTADOS[x] || x);
const nichosTxt = l => (l || []).map(n => NICHOS[n] || n).join(', ');
const ehLead = p => !!p && p.origem === 'busca_leads';
const leadsOk = () => !!(crm().leads && crm().leads.config);
const LEADS_PAG = 50;
const novaBusca = () => ({ cidade: '', uf: 'SP', nichos: {}, erro: '', r: null, sel: {}, filtro: '', ver: LEADS_PAG, ocupado: '' });
const buscaLeads = () => ui.leads || (ui.leads = novaBusca());
function abasLig() {
  return leadsOk() ? `<div class="ff-cats abas-lig" role="tablist">${[['', 'Registrar e retornos'], ['leads', 'Buscar leads']].map(([k, t]) => `<button class="chip${(ui.ligTela || '') === k ? ' on' : ''}" role="tab" aria-selected="${(ui.ligTela || '') === k}" data-act="lig-tela" data-v="${k}">${t}</button>`).join('')}</div>` : '';
}
const mapaGoogle = (l, r) => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent([l.nome, l.endereco, r.cidade, r.uf].filter(Boolean).join(', '));
const leadsVistos = b => { const q = b.filtro.trim().toLowerCase(); return b.r.lojas.filter(l => (!b.soNovas || !l.repetida) && (!q || (l.nome + ' ' + l.endereco).toLowerCase().includes(q))); };
const leadsMarcados = b => b.r ? b.r.lojas.filter(l => b.sel[l.id] && !l.repetida) : [];
function saldoTxt(s, adm) {
  return adm ? 'Administração: sem limite por dia.' : `Hoje você ainda tem <b>${s.buscas}</b> de ${s.buscas_dia} buscas e pode importar <b>${s.importacoes}</b> de ${s.importacoes_dia} lojas.`;
}
function vLeads(u) {
  const b = buscaLeads(), adm = u.papel === 'admin', s = crm().leads.saldo, semReg = !adm && !regiaoDe(u.id);
  return `<h1>Ligações</h1><p class="sub">Busque lojas de uma cidade, marque as que interessam e puxe para Possíveis clientes. ${!adm && !semReg ? `Sua região: ${esc(regiaoExtenso(u.id))}.` : ''}</p>
  ${abasLig()}
  ${semReg ? '<div class="panel"><p style="margin:0">Seu acesso não tem uma região definida, por isso não busca leads. Fale com a administração.</p></div>' : `
  <div class="panel" id="leadsBusca"><h2>Buscar lojas</h2>
    <div class="grid-leads"><label class="field"><span>Cidade</span><input id="ld-cidade" data-ld="cidade" list="ldCidades" autocomplete="off" value="${esc(b.cidade)}" placeholder="Ex.: Catanduva"></label>
      <label class="field"><span>Estado</span><select id="ld-uf" data-ld="uf">${Object.entries(ESTADOS).map(([k, t]) => `<option value="${k}" ${k === b.uf ? 'selected' : ''}>${t}</option>`).join('')}</select></label></div>
    <datalist id="ldCidades">${opcoesCidade(b.uf)}</datalist>
    <fieldset class="res"><legend>Nichos (pode marcar mais de um)</legend>${Object.entries(NICHOS).map(([k, t]) => `<label class="opt-res"><input type="checkbox" data-ldn="${k}" ${b.nichos[k] ? 'checked' : ''}> ${t}</label>`).join('')}</fieldset>
    <p class="err" role="alert" id="ldErro" ${b.erro ? '' : 'hidden'}>${esc(b.erro)}</p>
    <div class="bar" style="margin:12px 0 0"><button class="btn" data-act="leads-buscar" ${b.ocupado ? 'disabled' : ''}>${b.ocupado === 'buscar' ? 'Buscando…' : 'Buscar lojas'}</button><span class="note" id="ldSaldo">${s ? saldoTxt(s, adm) : ''}</span></div></div>
  ${b.r ? previaLeads(b, adm) : ''}`}`;
}
function previaLeads(b, adm) {
  const r = b.r, vis = leadsVistos(b), pag = vis.slice(0, b.ver), rep = r.lojas.filter(l => l.repetida).length, n = leadsMarcados(b).length;
  if (!r.lojas.length) return `<div class="panel" id="leadsPrevia"><h2>Nenhuma loja encontrada</h2><p class="note" style="margin:0">A base não tem loja de ${esc(nichosTxt(r.nichos))} com telefone em ${esc(r.cidade)}/${esc(r.uf)}. Tente outro nicho ou uma cidade vizinha.</p></div>`;
  return `<div class="panel" id="leadsPrevia"><div class="galtop"><h2 style="margin:0">${r.lojas.length} ${r.lojas.length === 1 ? 'loja' : 'lojas'} em ${esc(r.cidade)}/${esc(r.uf)}</h2>
      <span class="note">${esc(nichosTxt(r.nichos))}${rep ? ` · ${rep} já ${rep === 1 ? 'está' : 'estão'} na lista` : ''}${adm ? ` · região de ${esc(r.dona || 'ninguém')}` : ''}</span></div>
    <p class="note" style="margin:0 0 10px">Prévia: nada foi salvo ainda. Marque as lojas e clique em "${adm ? 'Puxar para a dona da região' : 'Puxar para minhas ligações'}".</p>
    <div class="bar"><input class="inp" style="width:min(18rem,100%)" type="search" id="ldFiltro" placeholder="Filtrar por nome ou endereço" value="${esc(b.filtro)}" aria-label="Filtrar lojas">
      <label class="check"><input type="checkbox" data-chg="leads-novas" ${b.soNovas ? 'checked' : ''}> Esconder as que já estão na lista</label>
      <button class="btn ghost sm" data-act="leads-todas">Marcar as que aparecem</button><button class="btn ghost sm" data-act="leads-nenhuma" ${n ? '' : 'disabled'}>Desmarcar todas</button></div>
    ${pag.length ? `<div class="tbl-wrap"><table class="tbl tbl-leads"><thead><tr><th><span class="so-leitor">Marcar</span></th><th>Loja</th><th>Telefone</th><th>Cidade</th><th>Endereço</th><th>Nicho</th><th>Avaliação</th></tr></thead><tbody>
      ${pag.map(l => `<tr class="${l.repetida ? 'ja-tem' : ''}"><td><input type="checkbox" data-lds="${esc(l.id)}" aria-label="Marcar ${esc(l.nome)}" ${l.repetida ? 'disabled' : b.sel[l.id] ? 'checked' : ''}></td>
        <td><b>${esc(l.nome)}</b>${l.repetida ? `<div><span class="chip warn">já está na lista</span>${l.pid ? ` <button class="linkbtn" data-act="abrir-prospect" data-id="${esc(l.pid)}">Abrir o cliente</button>` : ''}</div>` : ''}</td><td style="white-space:nowrap">${esc(telFmt(l.telefone))}</td><td>${esc(r.cidade)}/${esc(r.uf)}</td><td>${esc(l.endereco || '—')}</td><td>${esc(nichosTxt(l.nichos))}</td>
        <td><a href="${esc(mapaGoogle(l, r))}" target="_blank" rel="noopener">Ver no Google Maps</a></td></tr>`).join('')}</tbody></table></div>` : '<p class="note">Nenhuma loja com este filtro.</p>'}
    ${vis.length > pag.length ? `<div class="bar" style="margin:12px 0 0"><button class="btn ghost sm" data-act="leads-mais">Mostrar mais ${Math.min(LEADS_PAG, vis.length - pag.length)}</button><span class="note">Mostrando ${pag.length} de ${vis.length}.</span></div>` : ''}
    <div class="bar leads-acao"><button class="btn" data-act="leads-importar" ${n && !b.ocupado ? '' : 'disabled'}>${b.ocupado === 'importar' ? 'Puxando…' : adm ? 'Puxar para a dona da região' : 'Puxar para minhas ligações'}</button><span class="note" id="ldMarcadas">${marcadasTxt(n)}</span></div>
    <p class="note" style="margin:10px 0 0">Dados: Overture Maps Foundation, overturemaps.org (base aberta).</p></div>`;
}
// a loja que já está na lista (telefone ou nome e cidade) vem travada, com o atalho para abrir o cliente
function marcarRepetidas(r) { r.lojas.forEach(l => { const p = lojaDoTel(l.telefone) || lojaDoNome(l.nome, r.cidade, r.uf); if (p) { l.repetida = true; l.pid = p.id; } }); }
const marcadasTxt = n => n ? `${n} ${n === 1 ? 'loja marcada' : 'lojas marcadas'}` : 'Nenhuma loja marcada';
// cidades do estado escolhido, para completar enquanto digita (município e DDD ficam no banco)
const cidadesUF = {};
const opcoesCidade = uf => (cidadesUF[uf] || []).map(c => `<option value="${esc(c)}"></option>`).join('');
async function carregarCidades(uf) {
  if (cidadesUF[uf]) return;
  try { cidadesUF[uf] = (await SB.sel('cidades_ddd', `select=nome&uf=eq.${uf}&order=nome.asc`)).map(x => x.nome); } catch (e) { return; }
  const d = $('#ldCidades'); if (d && buscaLeads().uf === uf) d.innerHTML = opcoesCidade(uf);
}

/* ---------- relatório do administrador: buscas, resultado das lojas importadas e limites ---------- */
function relLeads(de, ate, r) {
  if (!leadsOk()) return '';
  const L = crm().leads, dentro = d => d >= de && d <= ate, quemV = id => !r.vendedor || id === r.vendedor;
  const imp = crm().prospects.filter(p => ehLead(p) && dentro(diaDe(p.importado_em)) && (!r.cidade || p.cidade + '/' + p.uf === r.cidade)), leads = new Set(crm().prospects.filter(ehLead).map(p => p.id));
  const { clientes, ligs } = dadosRelatorio(), ls = ligs.filter(l => leads.has(l.prospect_id)), cl = clientes.filter(l => leads.has(l.prospect_id)), ids = [...new Set(ls.map(l => l.vendedor_id).concat(imp.map(p => p.vendedora_id)))].filter(id => id && quemV(id));
  const linha = (nome, x, y, n) => `<tr><td><b>${esc(nome)}</b></td><td class="num">${n}</td><td class="num">${new Set(x.map(l => l.prospect_id)).size}</td><td class="num"><b>${x.length}</b></td>${Object.keys(RESULTADOS).map(k => `<td class="num">${y.filter(l => l.resultado === k).length}</td>`).join('')}<td class="num">${y.length ? Math.round(y.filter(l => l.resultado === 'numero_errado').length / y.length * 100) + '%' : '—'}</td></tr>`;
  const bs = L.buscas.filter(b => dentro(b.dia) && quemV(b.usuario_id) && (!r.cidade || b.cidade.toLowerCase() + '/' + b.uf === r.cidade.slice(0, -3).toLowerCase() + r.cidade.slice(-3))), g = L.config;
  return `<div class="panel" id="relLeads"><h2>Lojas da Busca de leads: resultado das ligações</h2>
    <p class="note" style="margin:0 0 10px">Só ligações feitas para lojas com origem "Busca de leads", no período e nos filtros acima. "Ligações" conta todas; nos resultados, cada loja conta uma vez, pela ligação mais recente. "Número errado %" mostra se os telefones da base são bons.</p>
    ${ids.length ? `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Vendedora</th><th class="num">Lojas importadas</th><th class="num">Lojas ligadas</th><th class="num">Ligações</th>${Object.values(RESULTADOS).map(([t]) => `<th class="num">${t}</th>`).join('')}<th class="num">Número errado %</th></tr></thead><tbody>
      ${ids.map(id => linha(nomeVend(id), ls.filter(l => l.vendedor_id === id), cl.filter(l => l.vendedor_id === id), imp.filter(p => p.vendedora_id === id).length)).join('')}${ids.length > 1 ? linha('Total', ls, cl, imp.filter(p => ids.includes(p.vendedora_id)).length) : ''}</tbody></table></div>` : '<p class="note" style="margin:0">Nenhuma loja importada ou ligada neste período.</p>'}
    <h3>Buscas feitas (${bs.length})</h3>
    ${bs.length ? `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Quando</th><th>Quem</th><th>Cidade</th><th>Nichos</th><th class="num">Encontradas</th><th class="num">Importadas</th></tr></thead><tbody>${bs.slice(0, 200).map(b => `<tr><td>${dataBR(b.dia)} ${horaDe(b.em)}</td><td>${esc(nomeVend(b.usuario_id))}</td><td>${esc(b.cidade)}/${esc(b.uf)}</td><td>${esc(nichosTxt(b.nichos))}</td><td class="num">${b.encontradas}</td><td class="num">${b.importadas}</td></tr>`).join('')}</tbody></table></div>` : '<p class="note" style="margin:0">Nenhuma busca neste período.</p>'}
    <h3>Limites por vendedora</h3>
    <div class="bar" style="align-items:end;margin:0"><label class="field"><span>Buscas por dia</span><input class="inp" id="lcBuscas" type="number" min="0" max="500" value="${g.buscas_dia}"></label><label class="field"><span>Lojas importadas por dia</span><input class="inp" id="lcImp" type="number" min="0" max="1000" value="${g.importacoes_dia}"></label>
      <label class="field"><span>Confiança mínima do cadastro (%)</span><input class="inp" id="lcConf" type="number" min="60" max="99" value="${Math.round(g.confianca_min * 100)}"></label><button class="btn sm" data-act="leads-limites">Salvar limites</button></div>
    <p class="note" style="margin:8px 0 0">Subir a confiança mostra menos lojas, com cadastro mais seguro. O menor valor é 60%.</p></div>`;
}

Object.assign(acts, {
  'lig-tela': e => { ui.ligTela = e.dataset.v; renderApp(); scrollTo(0, 0); if (ui.ligTela === 'leads') carregarCidades(buscaLeads().uf); },
  'leads-buscar': async () => {
    const b = buscaLeads(), nichos = Object.keys(NICHOS).filter(k => b.nichos[k]); if (b.ocupado) return;
    if (b.cidade.trim().length < 2) { b.erro = 'Informe a cidade.'; return renderApp(); }
    if (!nichos.length) { b.erro = 'Marque pelo menos um nicho.'; return renderApp(); }
    Object.assign(b, { erro: '', r: null, sel: {}, filtro: '', ver: LEADS_PAG, ocupado: 'buscar' }); renderApp();
    try { b.r = await SB.funcao('buscar-leads', { acao: 'buscar', cidade: b.cidade.trim(), uf: b.uf, nichos }); b.cidade = b.r.cidade; marcarRepetidas(b.r); crm().leads.saldo = b.r.saldo; }
    catch (e) { b.erro = msgErro(e); }
    b.ocupado = ''; if (ui.view === 'ligacoes') renderApp(); const p = $('#leadsPrevia'); if (p) p.scrollIntoView({ block: 'start' });
  },
  'leads-todas': () => {
    const b = buscaLeads(), adm = eu().papel === 'admin', s = crm().leads.saldo; let n = leadsMarcados(b).length, faltou = false;
    leadsVistos(b).slice(0, b.ver).forEach(l => { if (l.repetida || b.sel[l.id]) return; if (!adm && s && n >= s.importacoes) { faltou = true; return; } b.sel[l.id] = true; n++; });
    renderApp(); if (faltou) toast(`Marquei até o seu limite de hoje: ${s.importacoes} lojas.`);
  },
  'leads-nenhuma': () => { buscaLeads().sel = {}; renderApp(); },
  'leads-mais': () => { buscaLeads().ver += LEADS_PAG; renderApp(); },
  'leads-importar': async () => {
    const b = buscaLeads(), ms = leadsMarcados(b); if (!ms.length || b.ocupado) return;
    b.ocupado = 'importar'; b.erro = ''; renderApp();
    try {
      const r = await SB.funcao('buscar-leads', { acao: 'importar', busca: b.r.busca, ids: ms.map(l => l.id) });
      ms.forEach(l => { l.repetida = true; }); b.sel = {}; await API.recarregarCRM(); marcarRepetidas(b.r); if (crm().leads) crm().leads.saldo = r.saldo;
      toast(`${r.importadas} ${r.importadas === 1 ? 'loja entrou' : 'lojas entraram'} em Possíveis clientes${eu().papel === 'admin' && r.dona ? ' de ' + r.dona : ''}.${r.repetidas ? ` ${r.repetidas} já ${r.repetidas === 1 ? 'estava' : 'estavam'} na lista.` : ''}`);
    } catch (e) { b.erro = msgErro(e); toast(b.erro); }
    b.ocupado = ''; if (ui.view === 'ligacoes') renderApp();
  },
  'leads-limites': async () => {
    const n = id => Number(($(id) || {}).value), v = { buscas_dia: n('#lcBuscas'), importacoes_dia: n('#lcImp'), confianca_min: n('#lcConf') / 100 };
    if (!Number.isInteger(v.buscas_dia) || v.buscas_dia < 0 || v.buscas_dia > 500 || !Number.isInteger(v.importacoes_dia) || v.importacoes_dia < 0 || v.importacoes_dia > 1000) return toast('Use números inteiros: até 500 buscas e até 1000 lojas por dia.');
    if (!(v.confianca_min >= 0.6 && v.confianca_min <= 0.99)) return toast('A confiança vai de 60% a 99%.');
    try { await SB.upd('leads_config', { id: 1 }, { ...v, atualizado_em: new Date().toISOString() }); await API.recarregarCRM(); renderApp(); toast('Limites salvos.'); } catch (e) { toast(msgErro(e)); }
  }
});
Object.assign(chgs, { 'leads-novas': e => { const b = buscaLeads(); b.soNovas = e.checked; b.ver = LEADS_PAG; renderApp(); } });
let tLd = null;
document.addEventListener('input', ev => {
  const t = ev.target; if (!t.dataset || !ui.leads) return;
  if (t.dataset.ld === 'cidade') ui.leads.cidade = t.value;
  if (t.id === 'ldFiltro') { ui.leads.filtro = t.value; ui.leads.ver = LEADS_PAG; clearTimeout(tLd); tLd = setTimeout(() => { renderApp(); const i = $('#ldFiltro'); if (i) { i.focus(); i.setSelectionRange(i.value.length, i.value.length); } }, 300); }
});
document.addEventListener('change', ev => {
  const t = ev.target; if (!t.dataset || !ui.leads) return; const b = ui.leads;
  if (t.dataset.ld === 'uf') { b.uf = t.value; const d = $('#ldCidades'); if (d) d.innerHTML = opcoesCidade(b.uf); carregarCidades(b.uf); }
  if (t.dataset.ldn) b.nichos[t.dataset.ldn] = t.checked;
  if (t.dataset.lds) { b.sel[t.dataset.lds] = t.checked; const n = leadsMarcados(b).length, x = $('#ldMarcadas'), i = $('[data-act=leads-importar]'), z = $('[data-act=leads-nenhuma]'); if (x) x.textContent = marcadasTxt(n); if (i) i.disabled = !n; if (z) z.disabled = !n; }
});
document.addEventListener('keydown', ev => { if (ev.key === 'Enter' && ev.target.id === 'ld-cidade') { ev.preventDefault(); acts['leads-buscar'](); } });

/* ---------- Ficha do candidato ("Trabalhe conosco" e a ficha do RH) ----------
   Uma definição só para o formulário da página inicial (em etapas) e para a ficha que o RH abre e completa.
   Os campos marcados com "base" ficam nas colunas da candidatura; os outros vão juntos em "ficha". */
const ESTADO_CIVIL = ['Solteiro(a)', 'Casado(a)', 'União estável', 'Divorciado(a)', 'Separado(a)', 'Viúvo(a)'];
const AREAS_TC = ['Produção / fábrica', 'Solda e serralheria', 'Pintura', 'Montagem', 'Expedição e logística', 'Motorista', 'Vendas', 'Administrativo / financeiro', 'Marketing', 'Outra área'];
const CNH_CAT = ['Não tenho', 'A', 'B', 'AB', 'C', 'D', 'E', 'AC', 'AD', 'AE'];
const temCNH = v => !!v && v !== 'Não tenho';
// pergunta de sim/não com o detalhe que abre quando a resposta é "sim"
const sn = (k, rot, ...det) => [{ k, rot, t: 'simnao', perg: 1, obr: 1, l: 6 }, ...det.map(([dk, drot, extra]) => ({ k: dk, rot: drot, l: 3, max: 160, pai: k, obr: 1, se: [k, v => v === 'sim'], ...(extra || {}) }))];
const NOME_EMP = ['Último / atual emprego', 'Penúltimo emprego', 'Antepenúltimo emprego'];
const empAberto = (n, g) => [1, 2, 3].filter(i => i < n).every(i => g(`emp${i}_nenhum`) !== 'sim');      // sem "não tive" nos anteriores
const empTem = (n, g) => empAberto(n, g) && g(`emp${n}_nenhum`) !== 'sim';
const EMPREGOS = [1, 2, 3].flatMap(n => [
  { sub: NOME_EMP[n - 1], sk: `emp${n}_tit`, seF: g => empAberto(n, g) },
  { k: `emp${n}_nenhum`, rot: n === 1 ? 'Nunca trabalhei (é o meu primeiro emprego)' : 'Não tive outro emprego antes deste', t: 'check', l: 6, emp: n, seF: g => empAberto(n, g), ler: n === 1 ? 'Primeiro emprego' : 'Não teve' },
  { k: `emp${n}_empresa`, rot: 'Empresa', l: 3, max: 120, obr: 1, seF: g => empTem(n, g) },
  { k: `emp${n}_local`, rot: 'Cidade/UF da empresa', l: 3, max: 80, obr: 1, ph: 'Ex.: Catanduva/SP', seF: g => empTem(n, g) },
  { k: `emp${n}_funcao`, rot: 'Função', l: 2, max: 120, obr: 1, seF: g => empTem(n, g) },
  { k: `emp${n}_inicio`, rot: 'Entrou em', t: 'mes', l: 2, emp: n, obr: 1, seF: g => empTem(n, g) },
  { k: `emp${n}_fim`, rot: 'Saiu em', t: 'mes', l: 2, emp: n, obr: 1, seF: g => empTem(n, g) && (n > 1 || g('emp1_atual') !== 'sim') },
  ...(n === 1 ? [{ k: 'emp1_atual', rot: 'Ainda trabalho aqui', t: 'check', l: 2, emp: 1, ler: 'Ainda trabalha lá', seF: g => empTem(1, g) }] : []),
  { tempo: n, sk: `emp${n}_tempo`, seF: g => empTem(n, g) }]);
const PERGUNTAS = [
  { sub: 'Sobre a empresa e a vaga' },
  ...sn('parente', 'Tem parente que trabalha na empresa?', ['parente_quem', 'Quem? Qual o parentesco?']),
  ...sn('indicado', 'Foi indicado por algum funcionário?', ['indicado_por', 'Por quem?']),
  ...sn('ja_trabalhou', 'Já trabalhou na empresa?', ['ja_trab_periodo', 'Em qual período?', { ph: 'Ex.: 2019 a 2021' }], ['ja_trab_funcao', 'Em qual função?']),
  { k: 'como_soube', rot: 'Como soube da vaga?', t: 'sel', l: 3, obr: 1, ops: ['Indicação de funcionário', 'Amigos ou família', 'Redes sociais', 'Site da JCN', 'Placa na fábrica', 'Agência ou PAT/SINE', 'Outro'] },
  { k: 'como_soube_outro', rot: 'Qual?', l: 3, max: 120, obr: 1, se: ['como_soube', v => v === 'Outro'] },
  { sub: 'Sua situação' },
  ...sn('estudando', 'Está estudando?', ['estudando_que', 'O que está estudando?']),
  ...sn('desempregado', 'Está desempregado?', ['desempregado_desde', 'Desde quando?']),
  ...sn('aposentado', 'É aposentado?'),
  ...sn('alfabetizado', 'É alfabetizado (sabe ler e escrever)?')];
const SAUDE = [
  ...sn('dores_costas', 'Tem dores nas costas?'),
  ...sn('acidente_trab', 'Já sofreu algum acidente de trabalho?', ['acidente_qual', 'O que aconteceu?']),
  ...sn('alergia', 'Tem alergias?', ['alergia_quais', 'A quê?']),
  ...sn('operado', 'Já foi operado?', ['operado_qual', 'Qual cirurgia?']),
  ...sn('prob_altura', 'Tem problemas com altura?'),
  ...sn('ouve_bem', 'Ouve bem?'),
  ...sn('diabetes', 'Tem diabetes?'),
  ...sn('cardiaco', 'Tem problemas cardíacos?'),
  ...sn('fratura', 'Já teve alguma fratura?', ['fratura_onde', 'Onde e quando?']),
  ...sn('med_controlado', 'Já fez uso de medicamentos controlados?', ['med_qual', 'Qual?']),
  ...sn('intoxicou', 'Já se intoxicou?', ['intoxicou_com', 'Com o quê?']),
  ...sn('quimico', 'Usa algum tipo de produto químico ou entorpecente?', ['quimico_qual', 'Qual?']),
  ...sn('enxaqueca', 'Tem enxaqueca?'),
  ...sn('bronquite', 'Tem bronquite?'),
  ...sn('hernia', 'Tem hérnia?')];
const SOBRE = [
  { k: 'pretende_empresa', rot: 'O que você pretende na empresa?', t: 'area', l: 6, max: 2000 },
  { k: 'pretende_fora', rot: 'O que você pretende ser fora da empresa?', t: 'area', l: 6, max: 2000 },
  { k: 'sobre', rot: 'Descreva um pouco de você', t: 'area', l: 6, max: 2000 },
  { k: 'observacoes', rot: 'Observações', t: 'area', l: 6, max: 2000 }];
const FICHA = [
  { id: 'voce', tit: 'Seus dados', curto: 'Seus dados', campos: [
    { k: 'nome', rot: 'Nome completo', obr: 1, l: 4, max: 160, auto: 'name', base: 1 },
    { k: 'nascimento', rot: 'Data de nascimento', t: 'data', l: 2, base: 1 },
    { k: 'nasc_local', rot: 'Cidade/UF', ler: 'Cidade/UF de nascimento', l: 2, max: 80, ph: 'Onde nasceu. Ex.: Catanduva/SP' },
    { k: 'estado_civil', rot: 'Estado civil', t: 'sel', l: 2, ops: ESTADO_CIVIL },
    { k: 'conjuge', rot: 'Nome do cônjuge', l: 2, max: 160, se: ['estado_civil', v => /Casado|União/.test(v)] },
    { k: 'mae', rot: 'Nome da mãe', l: 3, max: 160 },
    { k: 'pai', rot: 'Nome do pai', l: 3, max: 160 }] },
  { id: 'contato', tit: 'Contato e endereço', curto: 'Contato', campos: [
    { k: 'telefone', rot: 'WhatsApp com DDD', t: 'tel', obr: 1, l: 2, base: 1, auto: 'tel' },
    { k: 'telefone2', rot: 'Outro telefone para contato', t: 'tel', l: 2, ph: 'Para recado, se tiver' },
    { k: 'email', rot: 'E-mail', t: 'email', obr: 1, l: 2, base: 1, auto: 'email' },
    { k: 'cep', rot: 'CEP', t: 'cep', l: 2, auto: 'postal-code', dica: 'Com o CEP, a rua, o bairro e a cidade se preenchem sozinhos.' },
    { k: 'rua', rot: 'Rua / avenida', l: 4, max: 120, auto: 'address-line1' },
    { k: 'numero', rot: 'Número', l: 1, max: 15 },
    { k: 'complemento', rot: 'Complemento (apto, bloco)', l: 2, max: 60, auto: 'address-line2' },
    { k: 'bairro', rot: 'Bairro', l: 3, max: 80 },
    { k: 'cidade', rot: 'Cidade', obr: 1, l: 4, max: 80, base: 1, auto: 'address-level2' },
    { k: 'uf', rot: 'Estado', t: 'uf', obr: 1, l: 2, base: 1 }] },
  { id: 'vaga', tit: 'Vaga e experiência', curto: 'Vaga', campos: [
    { k: 'area', rot: 'Área de interesse', t: 'sel', obr: 1, l: 2, base: 1, ops: AREAS_TC },
    { k: 'cargo', rot: 'Cargo pretendido', l: 2, max: 120, base: 1, ph: 'Ex.: soldador, auxiliar de produção' },
    { k: 'escolaridade', rot: 'Escolaridade', t: 'sel', l: 2, base: 1, ops: ['Ensino fundamental', 'Ensino médio incompleto', 'Ensino médio completo', 'Curso técnico', 'Superior incompleto', 'Superior completo', 'Pós-graduação'] },
    { k: 'disponibilidade', rot: 'Pode começar', t: 'sel', l: 2, base: 1, ops: ['Imediata', 'Em 15 dias', 'Em 30 dias', 'A combinar'] },
    { k: 'pretensao', rot: 'Pretensão salarial', l: 2, max: 60, base: 1, ph: 'Ex.: R$ 2.500' },
    { k: 'linkedin', rot: 'LinkedIn ou portfólio', t: 'url', l: 2, max: 300, base: 1, ph: 'https://' },
    { k: 'experiencia', rot: 'Experiência profissional', t: 'area', l: 6, max: 4000, base: 1, ph: 'Últimas empresas, funções e tempo em cada uma.' },
    { k: 'mensagem', rot: 'Mensagem para o RH', t: 'area', l: 6, max: 2000, base: 1 }] },
  { id: 'empregos', tit: 'Últimos 3 empregos', curto: 'Empregos', nota: 'Comece pelo último (ou o atual). Se teve menos de 3 empregos, marque "Não tive outro emprego antes deste". Se nunca trabalhou, marque no primeiro.', campos: EMPREGOS },
  { id: 'docs', tit: 'Documentos', curto: 'Documentos', nota: 'Os documentos agilizam a contratação. Se não tiver algum agora, pode deixar em branco.', campos: [
    { k: 'cpf', rot: 'CPF', t: 'cpf', l: 2, obr: 1, dica: 'Um currículo por CPF: um envio novo substitui o anterior.' },
    { k: 'rg', rot: 'RG', l: 2, max: 20 },
    { k: 'rg_orgao', rot: 'Órgão emissor do RG', l: 2, max: 20, ph: 'Ex.: SSP/SP' },
    { k: 'pis', rot: 'PIS / PASEP / NIT', t: 'pis', l: 2 },
    { sub: 'CNH (carteira de motorista)' },
    { k: 'cnh_categoria', rot: 'Categoria', ler: 'CNH: categoria', t: 'sel', l: 2, ops: CNH_CAT },
    { k: 'cnh_numero', rot: 'Número da CNH', t: 'dig', n: 11, l: 2, se: ['cnh_categoria', temCNH] },
    { k: 'cnh_validade', rot: 'Vencimento da CNH', t: 'data', l: 2, se: ['cnh_categoria', temCNH] },
    { sub: 'Título de eleitor' },
    { k: 'titulo_numero', rot: 'Número do título', t: 'titulo', l: 2 },
    { k: 'titulo_zona', rot: 'Zona', ler: 'Título: zona', t: 'dig', n: 4, l: 2 },
    { k: 'titulo_secao', rot: 'Seção', ler: 'Título: seção', t: 'dig', n: 4, l: 2 }] },
  { id: 'familia', tit: 'Filhos', curto: 'Filhos', campos: [
    { k: 'filhos', rot: 'Tem filhos?', t: 'simnao', l: 2, obr: 1 },
    { k: 'filhos_qtd', rot: 'Quantos?', obr: 1, ler: 'Quantos filhos', t: 'qtd', l: 2, se: ['filhos', v => v === 'sim'] },
    { k: 'filhos_idades', rot: 'Idade de cada filho', t: 'idades', l: 6, se: ['filhos', v => v === 'sim'] }] },
  { id: 'corpo', tit: 'Características e uniforme', curto: 'Uniforme', nota: 'As medidas servem para separar o uniforme e os equipamentos de proteção.', campos: [
    { k: 'cor', rot: 'Cor ou raça (como você se declara)', t: 'sel', l: 2, ops: ['Branca', 'Preta', 'Parda', 'Amarela', 'Indígena', 'Prefiro não informar'] },
    { k: 'altura', rot: 'Altura (m)', t: 'dec', l: 2, ph: 'Ex.: 1,75' },
    { k: 'peso', rot: 'Peso (kg)', t: 'dec', l: 2, ph: 'Ex.: 78' },
    { k: 'calcado', rot: 'Número do calçado', t: 'sel', l: 3, ops: Array.from({ length: 16 }, (_, i) => String(33 + i)) },
    { k: 'camisa', rot: 'Tamanho da camisa', t: 'sel', l: 3, ops: ['PP', 'P', 'M', 'G', 'GG', 'XG', 'XGG', 'EG'] }] },
  { id: 'perguntas', tit: 'Perguntas', curto: 'Perguntas', campos: PERGUNTAS },
  { id: 'saude', tit: 'Saúde', curto: 'Saúde', nota: 'Responda com sinceridade. As respostas ficam guardadas só com o RH.', campos: SAUDE },
  { id: 'banco', tit: 'Pagamento', curto: 'Pagamento', nota: 'Usado só se você for contratado.', campos: [
    { k: 'pix_tipo', rot: 'Tipo da chave PIX', t: 'sel', l: 2, ops: ['CPF', 'Celular', 'E-mail', 'Chave aleatória'] },
    { k: 'pix', rot: 'Chave PIX', l: 4, max: 120, se: ['pix_tipo', v => !!v] },
    ...sn('itau', 'Tem conta no banco Itaú?', ['itau_banco', 'Banco', { ro: 'Itaú Unibanco (341)', obr: 0 }], ['itau_agencia', 'Agência', { t: 'dig', n: 4, ph: '4 números' }],
      ['itau_conta', 'Conta', { t: 'dig', n: 12, ph: 'Sem o dígito' }], ['itau_digito', 'Dígito', { max: 1, ph: 'Ex.: 5' }])] },
  { id: 'sobre', tit: 'Sobre você', curto: 'Sobre você', campos: SOBRE }
];
const FICHA_DEFS = FICHA.flatMap(s => s.campos.filter(c => c.k));
const FICHA_COND = FICHA.flatMap(s => s.campos.filter(c => (c.k || c.sk) && (c.se || c.seF)));
const seOk = (c, g) => c.seF ? c.seF(g) : !c.se || c.se[1](g(c.se[0]) || '');
function tempoEmprego(v, e) {
  const a = v[e + '_inicio'], b = v[e + '_atual'] === 'sim' ? hojeISO().slice(0, 7) : v[e + '_fim'];
  if (!/^\d{4}-\d{2}$/.test(a || '') || !/^\d{4}-\d{2}$/.test(b || '')) return '';
  const m = (+b.slice(0, 4) - +a.slice(0, 4)) * 12 + (+b.slice(5) - +a.slice(5)) + 1; if (m < 1) return '';
  const an = Math.floor(m / 12), me = m % 12;
  return 'Tempo: ' + [an ? an + (an > 1 ? ' anos' : ' ano') : '', me ? me + (me > 1 ? ' meses' : ' mês') : ''].filter(Boolean).join(' e ');
}
const defDe = k => FICHA_DEFS.find(c => c.k === k);
const BASE_K = FICHA_DEFS.filter(c => c.base).map(c => c.k);

/* números com máscara */
const MASCARA = {
  cpf: d => d.slice(0, 11).replace(/^(\d{3})(\d)/, '$1.$2').replace(/^(\d{3})\.(\d{3})(\d)/, '$1.$2.$3').replace(/\.(\d{3})(\d)/, '.$1-$2'),
  cep: d => d.slice(0, 8).replace(/^(\d{5})(\d)/, '$1-$2'),
  pis: d => d.slice(0, 11).replace(/^(\d{3})(\d)/, '$1.$2').replace(/^(\d{3})\.(\d{5})(\d)/, '$1.$2.$3').replace(/^(\d{3})\.(\d{5})\.(\d{2})(\d)/, '$1.$2.$3-$4'),
  titulo: d => d.slice(0, 12).replace(/(\d{4})(?=\d)/g, '$1 '),
  tel: d => { d = d.slice(0, 11); return d.length > 10 ? `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}` : d.length > 6 ? `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}` : d.length > 2 ? `(${d.slice(0, 2)}) ${d.slice(2)}` : d; }
};
function cpfValido(c) {
  const d = soDig(c); if (d.length !== 11 || /^(\d)\1{10}$/.test(d)) return false;
  const dv = n => { let s = 0; for (let i = 0; i < n; i++) s += +d[i] * (n + 1 - i); const r = (s * 10) % 11; return r === 10 ? 0 : r; };
  return dv(9) === +d[9] && dv(10) === +d[10];
}
function pisValido(p) {
  const d = soDig(p); if (d.length !== 11 || /^(\d)\1{10}$/.test(d)) return false;
  const s = [3, 2, 9, 8, 7, 6, 5, 4, 3, 2].reduce((t, w, i) => t + w * +d[i], 0), r = 11 - (s % 11);
  return (r >= 10 ? 0 : r) === +d[10];
}
const numBR = v => { const t = String(v || '').trim().replace(/\s/g, '').replace(',', '.'); return t === '' ? NaN : Number(t); };

/* desenho dos campos: p = prefixo dos ids ("tc" no site, "rf" na ficha do RH); v = valores */
function campoFicha(c, p, v) {
  const id = `${p}-${c.k}`, val = v[c.k] == null ? '' : v[c.k], obr = c.obr && p === 'tc' ? ' <b class="obr" aria-hidden="true">*</b>' : '';
  const att = `id="${id}" ${c.obr && p === 'tc' ? 'aria-required="true"' : ''} ${c.auto ? `autocomplete="${c.auto}"` : ''} ${c.ph ? `placeholder="${esc(c.ph)}"` : ''}`;
  const cx = (dentro, rotulo = true) => `<${rotulo ? 'label' : 'div'} class="field fc fc-${c.l || 2}" data-fk="${p}:${c.k}"${seOk(c, k => v[k] || '') ? '' : ' hidden'}><span>${esc(c.rot)}${obr}</span>${dentro}${c.dica ? `<small class="fc-dica">${esc(c.dica)}</small>` : ''}</${rotulo ? 'label' : 'div'}>`;
  const mask = (t, d) => MASCARA[t] ? MASCARA[t](soDig(d)) : d;
  switch (c.t) {
    case 'sel': case 'uf': { const ops = c.t === 'uf' ? UFS : c.ops, cur = val || (c.t === 'uf' && p === 'tc' ? 'SP' : '');
      return cx(`<select ${att}><option value="">Escolha</option>${[...new Set([...ops, cur].filter(Boolean))].map(o => `<option ${o === cur ? 'selected' : ''}>${esc(o)}</option>`).join('')}</select>`); }
    case 'simnao': if (c.perg) { const fil = FICHA_DEFS.filter(d => d.pai === c.k);
      return `<div class="field fc fc-6 fc-perg" data-fk="${p}:${c.k}"><span class="fc-q">${esc(c.rot)}</span><div class="fc-sn" role="radiogroup" aria-label="${esc(c.rot)}">${[['sim', 'Sim'], ['nao', 'Não']].map(([x, t]) => `<label><input type="radio" name="${id}" value="${x}" ${val === x ? 'checked' : ''}> ${t}</label>`).join('')}</div>${fil.length ? `<div class="fc-det">${fil.map(d => campoFicha(d, p, v)).join('')}</div>` : ''}</div>`; }
      return cx(`<div class="fc-sn" role="radiogroup" aria-label="${esc(c.rot)}">${[['sim', 'Sim'], ['nao', 'Não']].map(([x, t]) => `<label><input type="radio" name="${id}" value="${x}" ${val === x ? 'checked' : ''}> ${t}</label>`).join('')}</div>`, false);
    case 'area': return cx(`<textarea ${att} rows="4" maxlength="${c.max || 2000}">${esc(val)}</textarea>`);
    case 'mes': return cx(`<input type="month" ${att} value="${esc(val)}">`);
    case 'check': return cx(`<label class="check fc-chk"><input type="checkbox" id="${id}" value="sim" ${val === 'sim' ? 'checked' : ''}> ${esc(c.rot)}</label>`, false).replace(`<span>${esc(c.rot)}${obr}</span>`, c.l === 6 ? '' : '<span>&nbsp;</span>');
    case 'data': return cx(`<input type="date" ${att} value="${esc(val)}">`);
    case 'email': return cx(`<input type="email" ${att} maxlength="160" value="${esc(val)}">`);
    case 'url': return cx(`<input type="url" ${att} maxlength="${c.max}" value="${esc(val)}">`);
    case 'qtd': return cx(`<input type="number" min="1" max="15" step="1" inputmode="numeric" ${att} value="${esc(val)}">`);
    case 'dec': return cx(`<input inputmode="decimal" ${att} maxlength="6" value="${esc(String(val).replace('.', ','))}">`);
    case 'idades': { const n = Math.min(15, Math.max(0, +v.filhos_qtd || 0)), ids = Array.isArray(val) ? val : [];
      return cx(`<div class="fc-idades" id="${id}">${n ? Array.from({ length: n }, (_, i) => `<label class="fc-idade"><span>${i + 1}º filho</span><input id="${id}-${i}" type="number" min="0" max="60" inputmode="numeric" value="${esc(ids[i] == null ? '' : ids[i])}" aria-label="Idade do ${i + 1}º filho"> <small>anos</small></label>`).join('') : '<p class="note" style="margin:0">Informe quantos filhos.</p>'}</div>`, false); }
    case 'tel': case 'cpf': case 'cep': case 'pis': case 'titulo': case 'dig':
      return cx(`<input inputmode="numeric" data-mask="${c.t}" ${att} maxlength="${c.t === 'dig' ? c.n : 20}" value="${esc(mask(c.t, val))}">`);
    default: if (c.ro) return cx(`<input ${att} value="${esc(c.ro)}" readonly tabindex="-1">`);
      return cx(`<input ${att} maxlength="${c.max || 120}" value="${esc(val)}">`);
  }
}
const camposDaEtapa = (s, p, v) => `<div class="fc-grid">${s.campos.filter(c => !c.pai).map(c => { const esc_ = (c.se || c.seF) && !seOk(c, k => v[k] || '') ? ' hidden' : '';
  return c.sub ? `<h4 class="fc-sub"${c.sk ? ` data-fk="${p}:${c.sk}"` : ''}${esc_}>${esc(c.sub)}</h4>` : c.tempo ? `<p class="fc-tempo fc-6" id="${p}-emp${c.tempo}_tempo" data-fk="${p}:${c.sk}"${esc_}>${esc(tempoEmprego(v, 'emp' + c.tempo))}</p>` : campoFicha(c, p, v); }).join('')}</div>`;

/* leitura dos campos que estão à vista */
function valorCampo(p, k) {
  const c = defDe(k); if (!c) return '';
  if (c.t === 'simnao') { const r = document.querySelector(`input[name="${p}-${k}"]:checked`); return r ? r.value : ''; }
  if (c.t === 'check') { const el = document.getElementById(`${p}-${k}`); return el && el.checked ? 'sim' : ''; }
  if (c.t === 'idades') return $$(`[id^="${p}-${k}-"]`).map(i => i.value.trim());
  const el = document.getElementById(`${p}-${k}`); return el ? el.value : '';
}
const visivel = (p, c) => seOk(c, k => valorCampo(p, k));
function lerFicha(p) { const v = {}; FICHA_DEFS.forEach(c => { v[c.k] = valorCampo(p, c.k); }); return v; }
// confere os campos (de uma etapa ou de todas); devolve [mensagem, chave] ou null
function problemaFicha(p, v, so, publico) {
  for (const c of FICHA_DEFS) {
    if (so && !so.includes(c.k)) continue;
    if (!visivel(p, c)) continue;
    const x = v[c.k], t = typeof x === 'string' ? x.trim() : x, d = soDig(t);
    if (publico && c.obr && !t) return [c.k === 'nome' ? 'Informe o nome completo.' : c.k === 'telefone' ? 'Informe o WhatsApp com DDD.' : c.k === 'area' ? 'Escolha a área de interesse.' : c.k === 'cpf' ? 'Informe o CPF.' : c.t === 'simnao' ? `Responda: ${c.rot}` : c.pai ? `${defDe(c.pai).rot.replace(/\?$/, '')}: preencha "${c.rot.replace(/\?$/, '')}".` : c.emp || /^emp\d_/.test(c.k) ? `${NOME_EMP[+c.k[3] - 1]}: preencha "${c.rot}" (ou marque que não teve).` : `Preencha: ${c.rot}.`, c.k];
    if (c.k === 'nome' && ((publico && t.split(/\s+/).length < 2) || t.length < 3)) return ['Informe o nome completo.', c.k];
    if (!t || (Array.isArray(t) && !t.some(Boolean))) continue;
    if (c.t === 'email' && !/^\S+@\S+\.\S+$/.test(t)) return ['Confira o e-mail.', c.k];
    if (c.t === 'tel') { const n = d.replace(/^55(?=\d{10,11}$)/, ''); if (n.length < 10 || n.length > 11) return [c.k === 'telefone' ? 'Informe o WhatsApp com DDD.' : 'Confira o outro telefone: DDD + número.', c.k]; }
    if (c.t === 'cep' && d.length !== 8) return ['O CEP tem 8 números.', c.k];
    if (c.t === 'cpf' && !cpfValido(d)) return ['Confira o CPF: o número não é válido.', c.k];
    if (c.t === 'pis' && !pisValido(d)) return ['Confira o PIS: o número não é válido.', c.k];
    if (c.t === 'titulo' && d.length !== 12) return ['O título de eleitor tem 12 números.', c.k];
    if (c.k === 'cnh_numero' && (d.length < 9 || d.length > 11)) return ['Confira o número da CNH.', c.k];
    if (c.t === 'dig' && c.k !== 'cnh_numero' && d.length > c.n) return [`Confira: ${c.rot}.`, c.k];
    if (c.k === 'itau_agencia' && d.length !== 4) return ['A agência tem 4 números.', c.k];
    if (c.k === 'itau_conta' && (d.length < 4 || d.length > 12)) return ['Confira o número da conta.', c.k];
    if (c.k === 'itau_digito' && !/^[0-9Xx]$/.test(t)) return ['O dígito da conta é um número só.', c.k];
    if (c.k === 'altura') { const n = numBR(t), m = n > 3 ? n / 100 : n; if (!(m >= 1 && m <= 2.3)) return ['Confira a altura, em metros (ex.: 1,75).', c.k]; }
    if (c.k === 'peso') { const n = numBR(t); if (!(n >= 30 && n <= 250)) return ['Confira o peso, em quilos (ex.: 78).', c.k]; }
    if (c.k === 'filhos_qtd' && !(+t >= 1 && +t <= 15)) return ['Informe quantos filhos (de 1 a 15).', c.k];
    if (c.k === 'filhos_idades' && t.some(a => a !== '' && !(+a >= 0 && +a <= 60))) return ['Confira a idade dos filhos.', c.k];
    if (c.t === 'mes' && !/^\d{4}-\d{2}$/.test(t)) return [`Confira a data: ${c.rot} (mês e ano).`, c.k];
    if (c.t === 'mes' && /_fim$/.test(c.k) && v[c.k.replace('_fim', '_inicio')] && t < v[c.k.replace('_fim', '_inicio')]) return ['A saída não pode ser antes da entrada.', c.k];
    if (c.t === 'mes' && t > hojeISO().slice(0, 7)) return ['Confira a data: ainda não chegamos nesse mês.', c.k];
    if (c.k === 'nascimento') { const a = (Date.now() - new Date(t + 'T12:00:00')) / 31557600000; if (!(a >= 14 && a <= 90)) return ['Confira a data de nascimento.', c.k]; }
  }
  return null;
}
// separa o que vai nas colunas e o que vai na ficha, só com o que está à vista
function montarFicha(p, v) {
  const base = {}, ficha = {};
  FICHA_DEFS.forEach(c => {
    let x = v[c.k]; if (!visivel(p, c)) x = c.base ? '' : undefined; if (x === undefined) return;
    if (typeof x === 'string') x = x.trim();
    if (['tel', 'cpf', 'cep', 'pis', 'titulo', 'dig'].includes(c.t)) x = soDig(x).replace(c.t === 'tel' ? /^55(?=\d{10,11}$)/ : /$^/, '');
    if (c.t === 'dec' && x) { let n = numBR(x); if (c.k === 'altura' && n > 3) n /= 100; x = String(n); }
    if (c.k === 'filhos_idades') x = (x || []).filter(a => a !== '').map(Number);
    if (c.ro) return;
    if (c.base) base[c.k] = x || ''; else if (x !== '' && !(Array.isArray(x) && !x.length)) ficha[c.k] = x;
  });
  return { base, ficha };
}
function irAoCampo(p, k) {
  const c = defDe(k), el = c && c.t === 'simnao' ? document.querySelector(`input[name="${p}-${k}"]`) : document.getElementById(`${p}-${k}`) || $(`[id^="${p}-${k}-"]`);
  if (el) { el.focus(); el.scrollIntoView({ block: 'center' }); }
}
// campos que aparecem conforme a resposta (cônjuge, CNH, filhos, chave PIX) e as idades dos filhos
function aplicarSe(p) {
  FICHA_COND.forEach(c => { const w = $(`[data-fk="${p}:${c.k || c.sk}"]`); if (w) w.hidden = !seOk(c, k => valorCampo(p, k)); });
}
function refazerIdades(p) {
  const box = document.getElementById(`${p}-filhos_idades`); if (!box) return;
  const antes = valorCampo(p, 'filhos_idades'), n = Math.min(15, Math.max(0, +valorCampo(p, 'filhos_qtd') || 0));
  const w = box.closest('.fc'); if (w) w.outerHTML = campoFicha(defDe('filhos_idades'), p, { filhos: valorCampo(p, 'filhos'), filhos_qtd: n, filhos_idades: antes });
}
// CEP: busca a rua, o bairro e a cidade (ViaCEP)
const cepsVistos = {};
async function buscarCEP(p) {
  const d = soDig(valorCampo(p, 'cep')); if (d.length !== 8 || cepsVistos[p] === d) return; cepsVistos[p] = d;
  try {
    const r = await fetch(`https://viacep.com.br/ws/${d}/json/`); const j = await r.json(); if (j.erro) return;
    const por = { rua: j.logradouro, bairro: j.bairro, cidade: j.localidade, uf: j.uf };
    Object.entries(por).forEach(([k, x]) => { const el = document.getElementById(`${p}-${k}`); if (el && x && !el.value.trim()) { el.value = x; el.dispatchEvent(new Event('input', { bubbles: true })); } });
    const n = document.getElementById(`${p}-numero`); if (n && !n.value) n.focus();
  } catch (e) { /* sem internet ou CEP fora da base: a pessoa digita */ }
}
document.addEventListener('input', ev => {
  const t = ev.target; if (!t.id || !/^(tc|rf)-/.test(t.id)) return;
  const p = t.id.slice(0, 2);
  if (t.dataset.mask && MASCARA[t.dataset.mask]) { const fim = t.selectionStart === t.value.length; t.value = MASCARA[t.dataset.mask](soDig(t.value)); if (fim) t.setSelectionRange(t.value.length, t.value.length); }
  if (t.id === `${p}-cep`) buscarCEP(p);
  if (t.id === `${p}-filhos_qtd`) refazerIdades(p);
  const em = t.id.match(/^(tc|rf)-(emp\d)_/); if (em) { const x = document.getElementById(`${p}-${em[2]}_tempo`); if (x) x.textContent = tempoEmprego(lerFicha(p), em[2]); }
});
document.addEventListener('change', ev => {
  const t = ev.target, id = t.id || t.name || ''; if (!/^(tc|rf)-/.test(id)) return;
  const p = id.slice(0, 2); aplicarSe(p);
  if (id === `${p}-filhos`) refazerIdades(p);
  const em = id.match(/^(tc|rf)-(emp\d)_/); if (em) { const x = document.getElementById(`${p}-${em[2]}_tempo`); if (x) x.textContent = tempoEmprego(lerFicha(p), em[2]); }
});

/* ficha para ler (RH): só o que foi preenchido, por grupo */
function textoCampo(c, x, ficha) {
  if (x == null || x === '' || (Array.isArray(x) && !x.length)) return '';
  switch (c.t) {
    case 'simnao': return x === 'sim' ? 'Sim' : x === 'nao' ? 'Não' : esc(x);
    case 'check': return x === 'sim' ? 'Sim' : '';
    case 'mes': return /^\d{4}-\d{2}$/.test(x) ? x.slice(5) + '/' + x.slice(0, 4) : esc(x);
    case 'data': return dataBR(String(x).slice(0, 10));
    case 'tel': return c.k === 'telefone' ? `<a href="https://wa.me/55${esc(soDig(x))}" target="_blank" rel="noopener">${esc(telFmt(x))}</a>` : esc(telFmt(x));
    case 'email': return `<a href="mailto:${esc(x)}">${esc(x)}</a>`;
    case 'url': return `<a href="${esc(/^https?:\/\//.test(x) ? x : 'https://' + x)}" target="_blank" rel="noopener nofollow">${esc(x)}</a>`;
    case 'cpf': case 'cep': case 'pis': case 'titulo': return esc(MASCARA[c.t](soDig(x)));
    case 'idades': return esc(x.map(a => a + (+a === 1 ? ' ano' : ' anos')).join(', '));
    case 'dec': return esc(String(x).replace('.', ',') + (c.k === 'altura' ? ' m' : ' kg'));
    case 'area': return `<span class="pre">${esc(x)}</span>`;
    default: return esc(x);
  }
}
function valoresDaCand(c) { const v = { ...(c.ficha || {}) }; BASE_K.forEach(k => { v[k] = c[k] == null ? '' : c[k]; }); if (v.area === 'A definir') v.area = ''; return v; }
function fichaParaLer(c) {
  const v = valoresDaCand(c), dl = l => `<dl class="cand-dl">${l.map(([k, t]) => `<div><dt>${esc(k)}</dt><dd>${t}</dd></div>`).join('')}</dl>`;
  return FICHA.map(s => {
    if (s.id === 'empregos') {
      const blocos = [1, 2, 3].map(n => { const e = `emp${n}`; if (v[e + '_nenhum'] === 'sim') return `<p class="cand-emp">${NOME_EMP[n - 1]}: ${n === 1 ? 'nunca trabalhou (primeiro emprego)' : 'não teve'}</p>`; const l = [['Empresa', esc(v[e + '_empresa'] || '')], ['Cidade/UF', esc(v[e + '_local'] || '')], ['Função', esc(v[e + '_funcao'] || '')],
        ['Período', [textoCampo(defDe(e + '_inicio'), v[e + '_inicio']), v[e + '_atual'] === 'sim' ? 'atual' : textoCampo(defDe(e + '_fim'), v[e + '_fim'])].filter(Boolean).join(' até ')], ['Tempo', esc(tempoEmprego(v, e).replace('Tempo: ', ''))]].filter(x => x[1]);
        return l.length ? `<p class="cand-emp">${NOME_EMP[n - 1]}</p>${dl(l)}` : ''; }).join('');
      return blocos ? `<h4 class="cand-sec">${esc(s.tit)}</h4>${blocos}` : '';
    }
    const linhas = s.campos.filter(x => x.k && !['experiencia', 'mensagem'].includes(x.k)).map(x => [x.ler || (x.pai ? (defDe(x.pai).rot.replace(/\?$/, '') + ': ' + x.rot.replace(/\?$/, '').toLowerCase()) : x.rot), textoCampo(x, v[x.k])]).filter(x => x[1]);
    return linhas.length ? `<h4 class="cand-sec">${esc(s.tit)}</h4>${s.id === 'saude' || s.id === 'perguntas' ? `<dl class="cand-dl cand-perg">${linhas.map(([k, t]) => `<div><dt>${esc(k)}</dt><dd>${t === 'Sim' ? '<b>Sim</b>' : t}</dd></div>`).join('')}</dl>` : dl(linhas)}` : '';
  }).join('');
}
// colunas da planilha de currículos
const FICHA_CSV = FICHA_DEFS.filter(c => !c.base);
const csvFicha = (c, f) => { const x = (f || {})[c.k]; return x == null ? '' : Array.isArray(x) ? x.join(', ') : c.t === 'simnao' ? (x === 'sim' ? 'Sim' : 'Não') : c.t === 'data' ? dataBR(String(x).slice(0, 10)) : String(x); };

/* ---------- RH: "Trabalhe conosco" (página inicial), currículos, reuniões e avisos ----------
   O candidato envia os dados e o currículo pelo site, sem login. O arquivo fica na pasta privada "rh".
   RH administrativo: tudo do RH (inclusive os logins do RH). RH assistente: vê, avalia e agenda, sem apagar.
   Quem é do RH não vê nada de vendas, pedidos ou financeiro. */
const ST_CAND = { novo: ['Novo', 'info'], em_analise: ['Em análise', ''], entrevista: ['Entrevista', 'warn'], aprovado: ['Aprovado', 'ok'], reprovado: ['Não aprovado', 'bad'], banco_talentos: ['Banco de talentos', ''] };
const ST_REU = { agendada: ['Agendada', 'info'], realizada: ['Realizada', 'ok'], cancelada: ['Cancelada', ''], faltou: ['Não compareceu', 'bad'] };
const rh = () => state.rh || { cands: [], reunioes: [] };
const candDe = id => rh().cands.find(c => c.id === id);
const reunioesDe = id => rh().reunioes.filter(r => r.candidatura_id === id);
const ehRHAdm = u => u && (u.papel === 'admin' || u.papel === 'rh_admin');
const dtHora = iso => { const d = new Date(iso); return d.toLocaleDateString('pt-BR') + ' às ' + d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }); };
const diaLocal = iso => dataLocal(iso);
const proximas = () => rh().reunioes.filter(r => r.status === 'agendada' && new Date(r.inicio).getTime() + r.duracao_min * 60000 > Date.now());
const naoVistos = () => rh().cands.filter(c => !c.visto_em);
function avisoRH() { return rh().indisponivel ? `<div class="panel"><p style="margin:0"><b>Falta um passo no banco.</b> Rode o arquivo <b>atualizacao-4.sql</b> no Supabase (SQL Editor, colar tudo, Run) para ligar o RH.</p></div>` : ''; }

/* ---------- Trabalhe conosco (página inicial): ficha em etapas ---------- */
const ETAPAS_TC = [...FICHA, { id: 'envio', tit: 'Currículo e envio', curto: 'Envio' }];
const RASCUNHO_TC = 'jcn-trabalhe';
let etapaTC = 0; const feitasTC = new Set();
function prepararTrabalhe() {
  const f = $('#tcForm'); if (!f || f.dataset.ok) return; f.dataset.ok = '1';
  let v = {}; try { v = JSON.parse(sessionStorage.getItem(RASCUNHO_TC)) || {}; } catch (e) { }
  f.innerHTML = `<ol class="tc-passos" aria-label="Etapas da ficha">${ETAPAS_TC.map((s, i) => `<li><button type="button" class="tc-passo" data-tc-ir="${i}"><b>${i + 1}</b><span>${esc(s.curto)}</span></button></li>`).join('')}</ol>
    <div class="tc-barra" aria-hidden="true"><span></span></div>
    ${FICHA.map((s, i) => `<fieldset class="tc-etapa" data-etapa="${i}" hidden><legend>${i + 1}. ${esc(s.tit)}</legend>${s.nota ? `<p class="note tc-nota">${esc(s.nota)}</p>` : ''}${camposDaEtapa(s, 'tc', v)}</fieldset>`).join('')}
    <fieldset class="tc-etapa" data-etapa="${FICHA.length}" hidden><legend>${FICHA.length + 1}. Currículo e envio</legend>
      <label class="tc-arq"><input id="tc-arquivo" type="file" accept=".pdf,.doc,.docx,image/jpeg,image/png,image/webp"><span id="tcArqNome">Escolher o currículo (PDF, Word ou foto, até 10 MB) *</span></label>
      <label class="tc-arq tc-foto"><input id="tc-foto" type="file" accept="image/jpeg,image/png,image/webp"><span id="tcFotoNome">Sua foto (opcional): JPG ou PNG, até 5 MB</span></label>
      <label class="check tc-lgpd"><input type="checkbox" id="tc-consentimento"> Autorizo a JCN Gourmet a guardar e usar estes dados, inclusive documentos e a cor/raça informada, apenas para processos seletivos e, se eu for contratado, para a minha admissão. *</label>
    </fieldset>
    <p class="tc-erro" role="alert" id="tcErro" hidden></p>
    <div class="tc-nav"><button type="button" class="btn ghost" id="tcVoltar">Voltar</button><button type="button" class="btn" id="tcSeguir">Continuar</button><button class="btn" type="submit" id="tcEnviar">Enviar currículo</button></div>`;
  f.addEventListener('submit', ev => { ev.preventDefault(); enviarCandidatura(); });
  f.addEventListener('click', ev => {
    const b = ev.target.closest('[data-tc-ir]'); if (b) return irEtapaTC(+b.dataset.tcIr);
    if (ev.target.closest('#tcVoltar')) return irEtapaTC(etapaTC - 1);
    if (ev.target.closest('#tcSeguir')) { const m = problemaFicha('tc', lerFicha('tc'), camposEtapa(etapaTC), true); if (m) return erroTC(m[0], m[1]); feitasTC.add(etapaTC); irEtapaTC(etapaTC + 1); }
  });
  const guardar = () => { try { sessionStorage.setItem(RASCUNHO_TC, JSON.stringify(lerFicha('tc'))); } catch (e) { } };
  f.addEventListener('input', () => { guardar(); $('#tcErro').hidden = true; }); f.addEventListener('change', guardar);
  $('#tc-foto').addEventListener('change', e => { const a = e.target.files[0]; $('#tcFotoNome').textContent = a ? `Foto: ${a.name} (${kb(a.size)})` : 'Sua foto (opcional): JPG ou PNG, até 5 MB'; });
  $('#tc-arquivo').addEventListener('change', e => { const a = e.target.files[0]; $('#tcArqNome').textContent = a ? `${a.name} (${kb(a.size)})` : 'Escolher o currículo (PDF, Word ou foto, até 10 MB) *'; });
  aplicarSe('tc'); irEtapaTC(0, true);
}
const camposEtapa = i => (FICHA[i] ? FICHA[i].campos.filter(c => c.k).map(c => c.k) : []);
function irEtapaTC(i, quieto) {
  i = Math.max(0, Math.min(ETAPAS_TC.length - 1, i)); etapaTC = i; $('#tcErro').hidden = true;
  $$('.tc-etapa').forEach(x => { x.hidden = +x.dataset.etapa !== i; });
  $$('.tc-passo').forEach((b, j) => { b.classList.toggle('feito', feitasTC.has(j) && j !== i); if (j === i) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current'); });
  $('.tc-barra span').style.width = Math.round((i + 1) / ETAPAS_TC.length * 100) + '%';
  $('#tcVoltar').hidden = i === 0; $('#tcSeguir').hidden = i === ETAPAS_TC.length - 1; $('#tcEnviar').hidden = i !== ETAPAS_TC.length - 1;
  if (!quieto) { const l = $(`.tc-etapa[data-etapa="${i}"] legend`); $('#trabalhe .tc-passos').scrollIntoView({ block: 'start', behavior: 'smooth' }); const pr = $(`.tc-etapa[data-etapa="${i}"] input:not([type=hidden]), .tc-etapa[data-etapa="${i}"] select, .tc-etapa[data-etapa="${i}"] textarea`); if (pr) setTimeout(() => { const at = document.activeElement, et = $(`.tc-etapa[data-etapa="${i}"]`); if (etapaTC === i && !(et && et.contains(at))) pr.focus({ preventScroll: true }); }, 300); }
}
function erroTC(m, k) {
  const i = k ? FICHA.findIndex(s => s.campos.some(c => c.k === k)) : -1; if (i >= 0 && i !== etapaTC) irEtapaTC(i, true);
  const e = $('#tcErro'); e.textContent = m; e.hidden = false;
  if (k === 'arquivo' || k === 'consentimento' || k === 'foto') { const c = $('#tc-' + k); if (c) c.focus(); } else if (k) irAoCampo('tc', k);
}
const TIPOS_CV = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'image/jpeg', 'image/png', 'image/webp'];
function tipoCV(f) {
  if (TIPOS_CV.includes(f.type)) return f.type;
  const e = (f.name.split('.').pop() || '').toLowerCase();
  return { pdf: 'application/pdf', doc: 'application/msword', docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', webp: 'image/webp' }[e] || '';
}
async function enviarCandidatura() {
  const v = lerFicha('tc'), m = problemaFicha('tc', v, null, true); if (m) return erroTC(m[0], m[1]);
  const { base, ficha } = montarFicha('tc', v), arq = $('#tc-arquivo').files[0];
  if (!arq) return erroTC('Anexe o seu currículo.', 'arquivo');
  const tipo = tipoCV(arq); if (!tipo) return erroTC('Envie o currículo em PDF, Word (DOC ou DOCX) ou foto (JPG ou PNG).', 'arquivo');
  if (arq.size > 10 * 1024 * 1024) return erroTC('O arquivo passa de 10 MB. Envie um arquivo menor.', 'arquivo');
  const foto = $('#tc-foto').files[0];
  if (foto && !['image/jpeg', 'image/png', 'image/webp'].includes(foto.type)) return erroTC('A foto precisa ser JPG ou PNG.', 'foto');
  if (foto && foto.size > 5 * 1024 * 1024) return erroTC('A foto passa de 5 MB. Envie uma menor.', 'foto');
  if (!$('#tc-consentimento').checked) return erroTC('Marque a autorização para o uso dos dados no processo seletivo.', 'consentimento');
  $('#tcErro').hidden = true; const bt = $('#tcEnviar'); bt.disabled = true; bt.textContent = 'Enviando…';
  try {
    const r = await SB.rpc('enviar_candidatura', { p: { ...base, ficha, consentimento: true } });
    const caminho = `curriculos/${r.chave}/${uid()}-${nomeSeguro(arq.name)}`;
    await SB.enviar('rh', caminho, arq, tipo);
    const cf = foto ? `curriculos/${r.chave}/foto-${uid()}.${extDe(foto.type)}` : '';
    if (foto) await SB.enviar('rh', cf, foto, foto.type);
    await SB.rpc('anexar_curriculo', { p_id: r.id, p_chave: r.chave, p_caminho: caminho, p_nome: arq.name, p_mime: tipo });
    if (foto) { try { await SB.rpc('anexar_foto', { p_id: r.id, p_chave: r.chave, p_caminho: cf, p_mime: foto.type }); } catch (e) { } }
    try { sessionStorage.removeItem(RASCUNHO_TC); } catch (e) { }
    $('#tcForm').hidden = true; const ok = $('#tcOk'); ok.hidden = false;
    ok.innerHTML = `<h3>Currículo enviado. Obrigado, ${esc(base.nome.split(' ')[0])}!</h3><p>O RH da JCN Gourmet vai analisar os seus dados e entra em contato pelo WhatsApp ou pelo e-mail ${esc(base.email)}.</p>${r.substituiu ? '<p class="note">Como já havia um currículo com este CPF, ele foi substituído por este.</p>' : ''}`;
    ok.scrollIntoView({ block: 'center' });
  } catch (e) { erroTC(msgErro(e)); } finally { bt.disabled = false; bt.textContent = 'Enviar currículo'; }
}

/* ---------- avisos: currículo novo e reunião chegando ---------- */
let rhConhecidos = null;
const notifOk = () => 'Notification' in window && Notification.permission === 'granted';
function notificar(titulo, corpo) { toast(titulo + (corpo ? ': ' + corpo : '')); if (notifOk()) { try { new Notification(titulo, { body: corpo || '', tag: titulo + corpo }); } catch (e) { } } }
function avisosRH() {
  const u = typeof eu === 'function' ? eu() : null; if (!u || !(ehRH(u.papel) || u.papel === 'admin')) return;
  const ids = new Set(rh().cands.map(c => c.id));
  if (rhConhecidos) rh().cands.filter(c => !rhConhecidos.has(c.id)).forEach(c => notificar('Novo currículo recebido', `${c.nome} · ${c.area}`));
  rhConhecidos = ids;
  const agora = Date.now(); let lidos = {}; try { lidos = JSON.parse(localStorage.getItem('jcn-avisos-reuniao')) || {}; } catch (e) { }
  proximas().forEach(r => {
    const falta = (new Date(r.inicio).getTime() - agora) / 60000, c = candDe(r.candidatura_id) || {};
    [[60, '1 hora'], [15, '15 minutos']].forEach(([m, t]) => {
      const k = r.id + ':' + m; if (falta <= m && falta > -5 && !lidos[k]) { lidos[k] = 1; notificar(`Reunião em ${falta < 1 ? 'instantes' : 'até ' + t}`, `${c.nome || 'Candidato'} às ${new Date(r.inicio).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}`); }
    });
  });
  try { localStorage.setItem('jcn-avisos-reuniao', JSON.stringify(lidos)); } catch (e) { }
}
setInterval(() => { if (!document.hidden) avisosRH(); }, 60000);
function painelAvisos() {
  const hoje = hojeISO(), amanha = somaDias(hoje, 1), prox = proximas().filter(r => diaLocal(r.inicio) <= amanha), nv = naoVistos().length;
  const sem = 'Notification' in window && Notification.permission === 'default';
  if (!prox.length && !nv && !sem) return '';
  return `<div class="avisos" role="status">
    ${nv ? `<p><b>${nv} ${nv === 1 ? 'currículo novo' : 'currículos novos'}</b> esperando a primeira leitura. <button class="linkbtn" data-act="rh-novos">Ver agora</button></p>` : ''}
    ${prox.map(r => { const c = candDe(r.candidatura_id) || {}; return `<p><b>Reunião ${diaLocal(r.inicio) === hoje ? 'hoje' : 'amanhã'} às ${new Date(r.inicio).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}</b> com ${esc(c.nome || '')}
      ${r.link ? ` · <a href="${esc(r.link)}" target="_blank" rel="noopener">Entrar na reunião</a>` : ''} · <button class="linkbtn" data-act="abrir-cand" data-id="${esc(r.candidatura_id)}">Abrir</button></p>`; }).join('')}
    ${sem ? `<p class="note">Quer ser avisado mesmo com o site em outra aba? <button class="linkbtn" data-act="rh-notif">Ativar avisos no navegador</button></p>` : ''}</div>`;
}

/* ---------- tela: Currículos ---------- */
function filtrarCands() {
  const f = ui.rhF || (ui.rhF = { busca: '', status: '', area: '', uf: '', per: '', novos: false }), q = f.busca.trim().toLowerCase(), qd = soDig(f.busca);
  const lim = f.per ? somaDias(hojeISO(), -(+f.per) + 1) : '';
  return rh().cands.filter(c => (!f.status || c.status === f.status) && (!f.area || c.area === f.area) && (!f.uf || c.uf === f.uf) && (!f.novos || !c.visto_em) && (!lim || diaLocal(c.criado_em) >= lim)
    && (!q || [c.nome, c.email, c.cidade, c.cargo, c.experiencia, c.mensagem].join(' ').toLowerCase().includes(q) || (qd.length >= 4 && ((c.telefone || '').includes(qd) || ((c.ficha || {}).cpf || '').includes(qd)))));
}
const estrelas = n => n ? '★'.repeat(n) + '☆'.repeat(5 - n) : '';
function vRH(u) {
  const f = ui.rhF || (ui.rhF = { busca: '', status: '', area: '', uf: '', per: '', novos: false }), lista = filtrarCands(), todos = rh().cands;
  const areas = [...new Set(todos.map(c => c.area))].sort(), ufs = [...new Set(todos.map(c => c.uf).filter(Boolean))].sort();
  const sel = (k, rot, ops) => `<select class="inp" style="width:auto" data-chg="rh-f" data-k="${k}" aria-label="${rot}"><option value="">${rot}</option>${ops.map(([v, t]) => `<option value="${esc(v)}" ${f[k] === v ? 'selected' : ''}>${esc(t)}</option>`).join('')}</select>`;
  const conta = k => todos.filter(c => c.status === k).length;
  return `<h1>Currículos</h1><p class="sub">Candidaturas do "Trabalhe conosco" do site e as fotos de currículo mandadas no grupo do RH no Telegram. Abra para ler, ver o currículo, avaliar e agendar a entrevista.</p>
  ${avisoRH()}${painelAvisos()}
  <div class="tiles">${[['novo', 'Novos'], ['em_analise', 'Em análise'], ['entrevista', 'Entrevista'], ['aprovado', 'Aprovados'], ['banco_talentos', 'Banco de talentos']].map(([k, t]) =>
    `<button class="tile tile-bt${f.status === k ? ' on' : ''}" data-act="rh-st" data-k="${k}"><span class="t-rot">${t}</span><b class="t-val">${conta(k)}</b></button>`).join('')}</div>
  <div class="bar"><input class="inp" style="width:min(18rem,100%)" type="search" id="rhBusca" placeholder="Buscar nome, cidade, cargo, telefone ou CPF" value="${esc(f.busca)}" aria-label="Buscar">
    ${sel('status', 'Todas as situações', Object.entries(ST_CAND).map(([k, [t]]) => [k, t]))}${sel('area', 'Todas as áreas', areas.map(a => [a, a]))}${sel('uf', 'Todos os estados', ufs.map(a => [a, a]))}
    ${sel('per', 'Desde o início', [['7', 'Últimos 7 dias'], ['30', 'Últimos 30 dias'], ['90', 'Últimos 90 dias']])}
    <label class="check"><input type="checkbox" data-chg="rh-f" data-k="novos" ${f.novos ? 'checked' : ''}> Só os não lidos</label>
    <button class="btn ghost sm" data-act="rh-csv">Baixar planilha</button></div>
  <p class="note">${lista.length} de ${todos.length} ${todos.length === 1 ? 'candidatura' : 'candidaturas'}</p>
  ${lista.length ? `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Recebido</th><th>Candidato</th><th>Área</th><th>Cidade</th><th>Situação</th><th>Avaliação</th><th>Reunião</th></tr></thead><tbody>
    ${lista.map(c => { const r = reunioesDe(c.id).filter(x => x.status === 'agendada' && new Date(x.inicio) > Date.now() - 3600000)[0]; return `<tr class="${c.visto_em ? '' : 'nao-lido'}">
      <td>${dataBR(diaLocal(c.criado_em))}</td>
      <td><button class="linkbtn" data-act="abrir-cand" data-id="${esc(c.id)}"><b>${esc(c.nome)}</b></button> ${c.visto_em ? '' : '<span class="chip info">Novo</span>'}${c.origem === 'telegram' ? ' <span class="chip tg">Telegram</span>' : ''}<div class="note">${[telFmt(c.telefone || ''), c.email].filter(Boolean).map(esc).join(' · ') || 'Dados a completar'}</div></td>
      <td>${esc(c.area)}${c.cargo ? `<div class="note">${esc(c.cargo)}</div>` : ''}</td><td>${c.cidade ? esc(c.cidade + (c.uf ? '/' + c.uf : '')) : '—'}</td>
      <td>${chip(ST_CAND[c.status])}</td><td class="estr">${estrelas(c.avaliacao)}</td><td>${r ? dtHora(r.inicio) : '—'}</td></tr>`; }).join('')}</tbody></table></div>`
    : `<div class="panel"><p class="note" style="margin:0">${todos.length ? 'Nenhuma candidatura com esses filtros.' : 'Nenhum currículo recebido ainda. Eles chegam pelo formulário "Trabalhe conosco" da página inicial e pelas fotos mandadas no grupo do RH no Telegram.'}</p></div>`}`;
}
function dCand(dr, u) {
  const c = candDe(dr.id); if (!c) return '';
  const d = dr.draft || (dr.draft = { status: c.status, avaliacao: c.avaliacao || 0, notas: c.notas || '' }), fv = dr.fdraft || valoresDaCand(c);
  const arqs = arquivosDe(c), falta = !c.telefone || !c.cidade || c.area === 'A definir', nf = Object.keys(c.ficha || {}).length;
  const rs = reunioesDe(c.id).slice().sort((a, b) => a.inicio < b.inicio ? 1 : -1), ag = dr.ag || (dr.ag = { data: somaDias(hojeISO(), 1), hora: '09:00', duracao: 30, link: '', obs: '' });
  if (c.foto_caminho) setTimeout(() => mostrarFotoCand(c), 0);
  return `${c.foto_caminho ? `<div class="cand-foto" id="candFoto" aria-label="Foto de ${esc(c.nome)}"></div>` : ''}<h2 class="dt">${esc(c.nome)}</h2><p class="note">${chip(ST_CAND[c.status])} · recebido em ${dtHora(c.criado_em)}${c.origem === 'telegram' ? ' · <span class="chip tg">pelo Telegram</span>' : ''}</p>
  ${fichaParaLer(c)}
  ${c.experiencia ? `<h3>Experiência</h3><p class="pre">${esc(c.experiencia)}</p>` : ''}${c.mensagem ? `<h3>Mensagem</h3><p class="pre">${esc(c.mensagem)}</p>` : ''}
  <h3>Currículo${arqs.length > 1 ? ` <span class="note">(${arqs.length} páginas)</span>` : ''}</h3>${arqs.length ? `<ul class="arqs">${arqs.map((a, i) => `<li><span>${arqs.length > 1 ? `<b>Página ${i + 1}</b> · ` : ''}<span class="note">${esc(a.nome || 'currículo')}</span></span><button class="btn sm" data-act="cv-ver" data-id="${esc(c.id)}" data-i="${i}">Ver</button><button class="btn ghost sm" data-act="cv-baixar" data-id="${esc(c.id)}" data-i="${i}">Baixar</button></li>`).join('')}</ul>` : '<p class="note">O candidato não chegou a enviar o arquivo.</p>'}
  <details class="panel cand-dados" ${falta || dr.fdraft ? 'open' : ''}><summary><b>${falta ? 'Completar a ficha do candidato' : 'Completar ou corrigir a ficha'}</b>${falta ? ' <span class="chip warn">faltam dados</span>' : nf ? '' : ' <span class="note">(sem documentos ainda)</span>'}</summary>
    ${FICHA.map(sc => `<h4 class="cand-sec">${esc(sc.tit)}</h4>${camposDaEtapa(sc, 'rf', fv)}`).join('')}
    <p class="err" role="alert" ${dr.erroDados ? '' : 'hidden'}>${esc(dr.erroDados || '')}</p>
    <div class="bar" style="margin-top:10px"><button class="btn" data-act="cand-dados">Salvar ficha</button></div></details>
  <h3>Avaliação do RH</h3>
  <div class="grid2"><label class="field"><span>Situação</span><select data-cd="status">${Object.entries(ST_CAND).map(([k, [t]]) => `<option value="${k}" ${k === d.status ? 'selected' : ''}>${t}</option>`).join('')}</select></label>
    <div class="field"><span>Nota</span><div class="estrelas" role="radiogroup" aria-label="Nota de 1 a 5">${[1, 2, 3, 4, 5].map(n => `<button role="radio" aria-checked="${d.avaliacao === n}" data-act="cd-nota" data-n="${n}" aria-label="${n} de 5">${n <= d.avaliacao ? '★' : '☆'}</button>`).join('')}</div></div></div>
  <label class="field" style="margin-top:10px"><span>Anotações</span><textarea data-cd="notas" rows="3">${esc(d.notas)}</textarea></label>
  <p class="err" role="alert" ${dr.erro ? '' : 'hidden'}>${esc(dr.erro || '')}</p>
  <div class="bar" style="margin-top:10px"><button class="btn" data-act="cand-salvar">Salvar avaliação</button></div>
  <h3>Reuniões</h3>
  ${rs.length ? `<ul class="reu-lista">${rs.map(r => linhaReu(r, false)).join('')}</ul>` : '<p class="note">Nenhuma reunião ainda.</p>'}
  <div class="panel agendar"><h4>Agendar reunião online (Google Meet)</h4>
    <div class="grid-ag"><label class="field"><span>Dia</span><input type="date" data-ag="data" value="${esc(ag.data)}" min="${hojeISO()}"></label><label class="field"><span>Hora</span><input type="time" data-ag="hora" value="${esc(ag.hora)}"></label>
      <label class="field"><span>Duração</span><select data-ag="duracao">${[15, 30, 45, 60, 90].map(m => `<option value="${m}" ${+ag.duracao === m ? 'selected' : ''}>${m} min</option>`).join('')}</select></label></div>
    <label class="field" style="margin-top:8px"><span>Link da reunião (opcional, cole depois de criar no Google Agenda)</span><input data-ag="link" value="${esc(ag.link)}" placeholder="https://meet.google.com/..."></label>
    <label class="field" style="margin-top:8px"><span>Observações</span><input data-ag="obs" value="${esc(ag.obs)}" maxlength="400"></label>
    <div class="bar" style="margin-top:10px"><button class="btn" data-act="reu-agendar">Agendar e abrir o Google Agenda</button></div>
    <p class="note" style="margin:6px 0 0">O Google Agenda abre com o candidato já convidado. Clique em <b>"Adicionar videoconferência do Google Meet"</b> (se ainda não estiver) e em <b>Salvar</b>: o Google envia o convite com o link para o e-mail do candidato.</p></div>
  <div class="foot"><button class="btn ghost" data-act="fechar">Fechar</button>${ehRHAdm(u) ? `<button class="btn danger" data-act="cand-apagar" data-confirm="Confirmar: apagar candidatura">Apagar candidatura</button>` : ''}</div>`;
}
function linkAgenda(r, c) {
  const z = d => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, ''), ini = new Date(r.inicio), fim = new Date(ini.getTime() + r.duracao_min * 60000);
  const q = new URLSearchParams({ action: 'TEMPLATE', text: `Entrevista JCN Gourmet: ${c.nome}`, dates: `${z(ini)}/${z(fim)}`, ctz: 'America/Sao_Paulo',
    details: `Entrevista online com ${c.nome} (${c.area}${c.cargo ? ', ' + c.cargo : ''}).\nWhatsApp: ${telFmt(c.telefone)}${r.observacoes ? '\n' + r.observacoes : ''}`, add: c.email, vcon: 'meet' });
  return 'https://calendar.google.com/calendar/render?' + q.toString();
}
function linhaReu(r, comNome) {
  const c = candDe(r.candidatura_id) || {}, futura = r.status === 'agendada';
  return `<li class="reu"><div><b>${dtHora(r.inicio)}</b> · ${r.duracao_min} min ${chip(ST_REU[r.status])}${comNome ? ` · <button class="linkbtn" data-act="abrir-cand" data-id="${esc(r.candidatura_id)}"><b>${esc(c.nome || '')}</b></button> <span class="note">${esc(c.area || '')}</span>` : ''}
    ${r.observacoes ? `<div class="note">${esc(r.observacoes)}</div>` : ''}</div>
    <div class="bar" style="margin:6px 0 0">${r.link ? `<a class="btn sm" href="${esc(r.link)}" target="_blank" rel="noopener">Entrar na reunião</a>` : ''}
      <a class="btn ghost sm" href="${esc(linkAgenda(r, c))}" target="_blank" rel="noopener">Abrir no Google Agenda</a>
      ${futura ? `<button class="btn ghost sm" data-act="reu-link" data-id="${esc(r.id)}">${r.link ? 'Trocar link' : 'Colar link do Meet'}</button>
        <button class="btn ghost sm" data-act="reu-st" data-id="${esc(r.id)}" data-s="realizada">Realizada</button><button class="btn ghost sm" data-act="reu-st" data-id="${esc(r.id)}" data-s="faltou">Não compareceu</button>
        <button class="btn ghost sm" data-act="reu-st" data-id="${esc(r.id)}" data-s="cancelada" data-confirm="Confirmar cancelamento">Cancelar</button>` : ''}</div>
    ${ui.reuLink === r.id ? `<div class="bar" style="margin:6px 0 0"><input class="inp" style="flex:1 1 220px;width:auto" id="reuLinkIn" placeholder="https://meet.google.com/..." value="${esc(r.link || '')}"><button class="btn sm" data-act="reu-link-salvar" data-id="${esc(r.id)}">Salvar link</button></div>` : ''}</li>`;
}

/* ---------- tela: Reuniões ---------- */
function vAgendaRH(u) {
  const hoje = hojeISO(), em7 = somaDias(hoje, 7), ps = proximas();
  const grupos = [['Hoje', ps.filter(r => diaLocal(r.inicio) === hoje)], ['Próximos 7 dias', ps.filter(r => diaLocal(r.inicio) > hoje && diaLocal(r.inicio) <= em7)], ['Mais adiante', ps.filter(r => diaLocal(r.inicio) > em7)]];
  const ant = rh().reunioes.filter(r => !ps.includes(r) && diaLocal(r.inicio) >= somaDias(hoje, -60)).sort((a, b) => a.inicio < b.inicio ? 1 : -1);
  return `<h1>Reuniões</h1><p class="sub">Entrevistas agendadas com os candidatos. O site avisa uma hora e quinze minutos antes de cada reunião.</p>
  ${avisoRH()}${painelAvisos()}
  ${grupos.map(([t, l]) => `<div class="panel"><h2>${t} (${l.length})</h2>${l.length ? `<ul class="reu-lista">${l.map(r => linhaReu(r, true)).join('')}</ul>` : '<p class="note" style="margin:0">Nenhuma reunião.</p>'}</div>`).join('')}
  <div class="panel"><h2>Anteriores (últimos 60 dias)</h2>${ant.length ? `<ul class="reu-lista">${ant.map(r => linhaReu(r, true)).join('')}</ul>` : '<p class="note" style="margin:0">Nenhuma reunião anterior.</p>'}</div>`;
}

/* ---------- tela: Equipe do RH (RH administrativo) ---------- */
function vEquipeRH(u) {
  if (!ehRHAdm(u)) return '';
  const eq = state.usuarios.filter(x => ehRH(x.papel)), ac = ui.acesso;
  return `<h1>Equipe do RH</h1><p class="sub">Logins do setor de RH. O RH administrativo controla tudo do RH; o RH assistente vê os currículos, avalia e agenda reuniões, sem apagar nada.</p>
  ${ac && ac.rh ? `<div class="acesso" role="status"><h2>Acesso de ${esc(ac.nome)}</h2><p>Envie estes dados para a pessoa e peça que ela troque a senha no primeiro acesso.</p>
    <dl id="acDados"><div><dt>E-mail</dt><dd>${esc(ac.login)}</dd></div><div><dt>Senha</dt><dd>${esc(ac.senha)}</dd></div></dl></div>` : ''}
  <div class="tbl-wrap"><table class="tbl"><thead><tr><th>Nome</th><th>E-mail</th><th>Perfil</th><th>Ativo</th><th></th></tr></thead><tbody>
    ${eq.map(x => `<tr><td><b>${esc(x.nome)}</b></td><td>${esc(x.email)}</td><td>${chip([PAPEIS[x.papel], x.papel === 'rh_admin' ? 'info' : ''])}</td>
      <td><input type="checkbox" class="toggle" data-act="toggle-user" data-id="${esc(x.id)}" ${x.ativo ? 'checked' : ''} ${x.id === sessao ? 'disabled' : ''} aria-label="${esc(x.nome)} ativo"></td>
      <td>${x.id === sessao ? '' : `<button class="btn ghost sm" data-act="rhq-senha" data-id="${esc(x.id)}" data-confirm="Confirmar: gerar senha nova">Nova senha</button>`}</td></tr>`).join('')}
  </tbody></table></div>
  <div class="panel" style="margin-top:16px"><h2>Novo login do RH</h2><div class="grid2">
    <label class="field"><span>Nome</span><input id="rqNome"></label><label class="field"><span>E-mail</span><input id="rqEmail" type="email"></label>
    <label class="field"><span>Perfil</span><select id="rqPapel"><option value="rh_assistente">RH assistente</option><option value="rh_admin">RH administrativo</option></select></label>
    <label class="field"><span>Senha inicial</span><input id="rqSenha" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="mínimo de 8 caracteres"></label></div>
    <div class="bar" style="margin:10px 0 0"><button class="btn sm" data-act="rhq-add">Criar login</button><button class="btn ghost sm" data-act="rhq-gerar">Gerar senha</button></div></div>`;
}

const fotosCand = {};
async function mostrarFotoCand(c) {
  try { if (!fotosCand[c.foto_caminho]) fotosCand[c.foto_caminho] = URL.createObjectURL(await SB.baixar('rh', c.foto_caminho));
    const el = $('#candFoto'); if (el) el.innerHTML = `<img src="${fotosCand[c.foto_caminho]}" alt="Foto de ${esc(c.nome)}">`; } catch (e) { }
}
// arquivos de currículos substituídos (mesmo CPF): o RH Administrativo apaga da pasta ao abrir o RH
async function limparArquivosRH() {
  const u = eu(); if (!u || !ehRHAdm(u)) return;
  try { const fila = await SB.sel('rh_apagar', 'select=caminho&limit=50'); for (const x of fila) { try { await SB.apagar('rh', x.caminho); } catch (e) { } await SB.del('rh_apagar', { caminho: x.caminho }); } } catch (e) { }
}
/* ---------- ações ---------- */
const AREAS_RH = ['Produção / fábrica', 'Solda e serralheria', 'Pintura', 'Montagem', 'Expedição e logística', 'Motorista', 'Vendas', 'Administrativo / financeiro', 'Marketing', 'Outra área'];
function arquivosDe(c) { const a = Array.isArray(c.arquivos) ? c.arquivos.filter(x => x && x.caminho) : []; return a.length ? a : c.curriculo_caminho ? [{ caminho: c.curriculo_caminho, nome: c.curriculo_nome, mime: c.curriculo_mime }] : []; }
async function arquivoCV(c, i) { const a = arquivosDe(c)[+i || 0]; if (!a) throw new Error('sem arquivo'); const blob = await SB.baixar('rh', a.caminho); return { a, blob, url: URL.createObjectURL(blob) }; }
Object.assign(acts, {
  'rh-novos': () => { ui.rhF = { ...(ui.rhF || {}), busca: '', status: '', area: '', uf: '', per: '', novos: true }; ui.view = 'rh'; renderApp(); },
  'rh-st': e => { ui.rhF.status = ui.rhF.status === e.dataset.k ? '' : e.dataset.k; renderApp(); },
  'rh-notif': async () => { if ('Notification' in window) { await Notification.requestPermission(); renderApp(); if (notifOk()) toast('Avisos do navegador ligados.'); } },
  'abrir-cand': async e => {
    const c = candDe(e.dataset.id); if (!c) return;
    ui.drawer = { tipo: 'cand', id: c.id }; renderDrawer();
    if (!c.visto_em) { try { await API.salvarCand(c.id, { visto_em: new Date().toISOString(), visto_por: SB.id, status: c.status === 'novo' ? 'em_analise' : c.status }); if (ui.drawer && ui.drawer.id === c.id) ui.drawer.draft = null; refresh(); } catch (x) { } }
  },
  'cd-nota': e => { const d = ui.drawer && ui.drawer.draft; if (!d) return; d.avaliacao = d.avaliacao === +e.dataset.n ? 0 : +e.dataset.n; renderDrawer(); },
  'cand-salvar': async () => {
    const dr = ui.drawer, d = dr.draft;
    try { await API.salvarCand(dr.id, { status: d.status, avaliacao: d.avaliacao || null, notas: d.notas.trim() || null }); dr.draft = null; dr.erro = ''; refresh(); toast('Avaliação salva.'); }
    catch (err) { dr.erro = msgErro(err); renderDrawer(); }
  },
  'cand-dados': async () => {
    const dr = ui.drawer, v = lerFicha('rf'), m = problemaFicha('rf', v, null, false);
    if (m) { dr.fdraft = v; dr.erroDados = m[0]; renderDrawer(); return irAoCampo('rf', m[1]); }
    const { base, ficha } = montarFicha('rf', v), nul = x => (x === '' ? null : x);
    const campos = { ficha }; BASE_K.forEach(k => { campos[k] = nul(base[k]); });
    campos.nome = base.nome; campos.area = base.area || 'A definir'; if (campos.email) campos.email = campos.email.toLowerCase();
    try { await API.salvarCand(dr.id, campos); dr.fdraft = null; dr.erroDados = ''; refresh(); toast('Ficha do candidato salva.'); }
    catch (err) { dr.fdraft = v; dr.erroDados = msgErro(err); renderDrawer(); }
  },
  'cand-apagar': async () => { const c = candDe(ui.drawer.id); if (!c || !ehRHAdm(eu())) return; try { await API.apagarCand(c); fecharDrawer(); renderApp(); toast('Candidatura apagada.'); } catch (err) { toast(msgErro(err)); } },
  'cv-ver': async e => {
    const c = candDe(e.dataset.id); if (!c) return;
    try { const f = await arquivoCV(c, e.dataset.i), m = f.a.mime || f.blob.type, v = document.createElement('div'); v.className = 'viewer';
      v.innerHTML = `<div class="vb"><b>${esc(f.a.nome || 'Currículo')}</b><button class="btn sm" data-act="cv-baixar" data-id="${esc(c.id)}" data-i="${+e.dataset.i || 0}">Baixar</button><button class="btn ghost sm" style="color:#fff;border-color:#fff" data-act="fechar-viewer">Fechar</button></div>
        <div class="vc">${m.startsWith('image/') ? `<img src="${f.url}" alt="Currículo">` : m === 'application/pdf' ? `<iframe title="Currículo" src="${f.url}"></iframe>` : '<p style="padding:20px">Este arquivo é do Word: use o botão Baixar para abrir no computador.</p>'}</div>`;
      document.body.appendChild(v); } catch (x) { toast('Não foi possível abrir o currículo agora.'); }
  },
  'cv-baixar': async e => { const c = candDe(e.dataset.id); if (!c) return; try { const f = await arquivoCV(c, e.dataset.i), a = document.createElement('a'); a.href = f.url; a.download = f.a.nome || 'curriculo'; document.body.appendChild(a); a.click(); a.remove(); } catch (x) { toast('Não foi possível baixar o currículo agora.'); } },
  'reu-agendar': async () => {
    const dr = ui.drawer, c = candDe(dr.id), ag = dr.ag; if (!c) return;
    const ini = new Date(`${ag.data}T${ag.hora || '09:00'}:00`);
    if (!ag.data || isNaN(ini) || ini.getTime() < Date.now() - 60000) { dr.erro = 'Escolha um dia e uma hora que ainda não passaram.'; return renderDrawer(); }
    const janela = window.open('about:blank', '_blank');                 // abre já no clique (o navegador bloqueia janela aberta depois)
    try {
      const r = await API.agendarReuniao({ candidatura_id: c.id, inicio: ini.toISOString(), duracao_min: +ag.duracao || 30, link: ag.link.trim() || null, observacoes: ag.obs.trim() || null }, c);
      const url = linkAgenda(r, c); if (janela) janela.location.href = url; else window.open(url, '_blank');
      dr.ag = null; dr.draft = null; dr.erro = ''; refresh(); toast('Reunião agendada. Termine o convite no Google Agenda.');
    } catch (err) { if (janela) janela.close(); dr.erro = msgErro(err); renderDrawer(); }
  },
  'reu-st': async e => { try { await API.salvarReuniao(e.dataset.id, { status: e.dataset.s }); refresh(); toast('Reunião marcada como ' + ST_REU[e.dataset.s][0].toLowerCase() + '.'); } catch (err) { toast(msgErro(err)); } },
  'reu-link': e => { ui.reuLink = ui.reuLink === e.dataset.id ? null : e.dataset.id; refresh(); const i = $('#reuLinkIn'); if (i) i.focus(); },
  'reu-link-salvar': async e => { const v = ($('#reuLinkIn') || {}).value || ''; if (v && !/^https:\/\//.test(v.trim())) return toast('Cole o link completo, começando com https://'); try { await API.salvarReuniao(e.dataset.id, { link: v.trim() || null }); ui.reuLink = null; refresh(); toast('Link salvo.'); } catch (err) { toast(msgErro(err)); } },
  'rh-csv': () => baixarCSV('curriculos.csv', [['Recebido', 'Origem', 'Nome', 'E-mail', 'WhatsApp', 'Nascimento', 'Cidade', 'UF', 'Área', 'Cargo', 'Escolaridade', 'Disponibilidade', 'Pretensão', ...FICHA_CSV.map(c => c.ler || c.rot), 'Situação', 'Nota', 'Anotações']]
    .concat(filtrarCands().map(c => [dataBR(diaLocal(c.criado_em)), c.origem === 'telegram' ? 'Telegram' : 'Site', c.nome, c.email, telFmt(c.telefone || ''), c.nascimento ? dataBR(c.nascimento) : '', c.cidade, c.uf, c.area, c.cargo, c.escolaridade, c.disponibilidade, c.pretensao,
      ...FICHA_CSV.map(x => csvFicha(x, c.ficha)), ST_CAND[c.status][0], c.avaliacao || '', c.notas]))),
  'rhq-gerar': () => { $('#rqSenha').value = gerarSenha(); },
  'rhq-add': async () => {
    if (!ehRHAdm(eu()) || ui.ocupado) return;
    const nome = $('#rqNome').value.trim(), email = $('#rqEmail').value.trim().toLowerCase(), papel = $('#rqPapel').value, senha = $('#rqSenha').value;
    if (!nome || !/^\S+@\S+\.\S+$/.test(email)) return toast('Informe nome e um e-mail válido.');
    if (senha.length < 8) return toast('Defina uma senha inicial com pelo menos 8 caracteres, ou use "Gerar senha".');
    ui.ocupado = true;
    try { await API.criarAcesso({ email, senha, perfil: { nome, papel, empresa: 'JCN Gourmet', ativo: true } }); ui.acesso = { nome, login: email, senha, rh: true }; renderApp(); toast('Login do RH criado.'); }
    catch (err) { toast(msgErro(err)); } finally { ui.ocupado = false; }
  },
  'rhq-senha': async e => {
    const x = user(e.dataset.id), s = gerarSenha(); if (!ehRHAdm(eu()) || !x) return;
    try { await API.definirSenha(x.id, s); ui.acesso = { nome: x.nome, login: x.email, senha: s, rh: true }; renderApp(); scrollTo(0, 0); toast('Senha nova definida.'); } catch (err) { toast(msgErro(err)); }
  }
});
Object.assign(chgs, { 'rh-f': e => { ui.rhF[e.dataset.k] = e.type === 'checkbox' ? e.checked : e.value; renderApp(); } });
let tRh = null;
document.addEventListener('input', ev => {
  const t = ev.target;
  if (t.id === 'rhBusca') { ui.rhF.busca = t.value; clearTimeout(tRh); tRh = setTimeout(() => { renderApp(); const i = $('#rhBusca'); if (i) { i.focus(); i.setSelectionRange(i.value.length, i.value.length); } }, 300); }
  if (t.dataset && t.dataset.cd && ui.drawer && ui.drawer.draft) ui.drawer.draft[t.dataset.cd] = t.value; if (/^rf-/.test(t.id || '') && ui.drawer && ui.drawer.tipo === 'cand') ui.drawer.fdraft = lerFicha('rf');
  if (t.dataset && t.dataset.ag && ui.drawer && ui.drawer.ag) ui.drawer.ag[t.dataset.ag] = t.value;
});
document.addEventListener('change', ev => { const t = ev.target; if (/^rf-/.test(t.id || t.name || '') && ui.drawer && ui.drawer.tipo === 'cand') ui.drawer.fdraft = lerFicha('rf'); if (t.dataset && t.dataset.cd && ui.drawer && ui.drawer.draft) ui.drawer.draft[t.dataset.cd] = t.value; if (t.dataset && t.dataset.ag && ui.drawer && ui.drawer.ag) ui.drawer.ag[t.dataset.ag] = t.value; });

/* ---------- Avisos no Telegram ----------
   O banco manda as mensagens pelo robô da JCN (vendas, financeiro, RH e resumo das 8h; o retorno de ligação aparece só no site).
   Aqui a administração guarda o código do robô, liga grupos e pessoas e escolhe o que cada um recebe.
   Cada pessoa da equipe também pode ligar o próprio Telegram para os avisos pessoais. */
const SETORES_TG = { vendas: 'Vendas', financeiro: 'Financeiro', rh: 'RH', tudo: 'Tudo' };
const tg = () => state.tg || { destinos: [], status: null };
async function carregarTG() {
  const p = papelAtual(); if (!p || p === 'ecommerce') { state.tg = { destinos: [], status: null }; return; }
  try {
    const [d, st] = await Promise.all([selTudo('tg_destinos', 'select=*&order=criado_em.asc,id.asc'), p === 'admin' ? SB.rpc('tg_status') : null]);
    state.tg = { destinos: d, status: st };
  } catch (e) { if (e.rede) throw e; state.tg = { destinos: [], status: null, indisponivel: true }; }
}
const meuTG = u => tg().destinos.find(d => d.perfil_id === u.id && d.ativo);
function blocoCodigo(c) {
  return c ? `<div class="tg-cod" role="status"><p>No Telegram, abra o robô da JCN${c.grupo ? ' dentro do grupo' : ''} e envie esta mensagem:</p>
    <p class="tg-cod-txt"><code>/start ${esc(c.codigo)}</code> <button class="btn ghost sm" data-act="tg-copiar" data-t="/start ${esc(c.codigo)}">Copiar</button></p>
    <p class="note">Em até 1 minuto o robô responde "Pronto!" e a ligação aparece aqui. O código vale por 2 dias.</p></div>` : '';
}
function vAvisos(u) {
  if (u.papel !== 'admin') return '';
  const st = tg().status || {}, ds = tg().destinos, f = ui.tgNovo || (ui.tgNovo = { nome: '', setores: ['vendas'], perfil: '', grupo: true });
  const pessoas = state.usuarios.filter(x => x.papel !== 'ecommerce' && x.ativo);
  if (tg().indisponivel) return `<h1>Avisos no Telegram</h1><div class="panel"><p style="margin:0"><b>Falta um passo no banco.</b> Rode o arquivo <b>atualizacao-5.sql</b> no Supabase (SQL Editor, colar tudo, Run).</p></div>`;
  return `<h1>Avisos no Telegram</h1><p class="sub">O site manda avisos pelo robô da JCN no Telegram: vendas, financeiro, RH e um resumo todo dia às 8h. Os retornos de ligação aparecem só no site, na tela Ligações.</p>
  <div class="panel"><h2>1. Robô da JCN ${st.token ? chip(['Ligado', 'ok']) : chip(['Falta o código', 'warn'])}</h2>
    ${st.token ? `<p class="note" style="margin:0 0 8px">Enviados nas últimas 24 horas: ${st.enviados_24h || 0}${st.falhas_24h ? ` · <b class="bad-t">falhas: ${st.falhas_24h}</b>` : ''} · na fila: ${st.pendentes || 0}${st.cron ? '' : ' · <b class="bad-t">o relógio de envio não está ligado: rode de novo o atualizacao-5.sql</b>'}</p>
      ${st.ultimo_erro ? `<p class="note">Último erro do Telegram: ${esc(String(st.ultimo_erro).slice(0, 200))}</p>` : ''}` : `<ol class="tg-passos"><li>No Telegram, procure <b>@BotFather</b> e envie <code>/newbot</code>.</li><li>Dê um nome (ex.: <b>JCN Gourmet Avisos</b>) e um usuário terminado em <b>bot</b> (ex.: <b>jcngourmet_avisos_bot</b>).</li><li>O BotFather responde com um código parecido com <code>123456789:ABCdef...</code>. Cole aqui embaixo.</li></ol>`}
    <div class="bar" style="margin:8px 0 0"><input class="inp" style="flex:1 1 280px;width:auto" id="tgToken" type="password" autocomplete="off" placeholder="${st.token ? 'Trocar o código do robô' : 'Código do robô (do BotFather)'}"><button class="btn sm" data-act="tg-token">${st.token ? 'Trocar código' : 'Salvar código'}</button></div>
    <p class="note" style="margin:6px 0 0">O código fica guardado no cofre do Supabase e não aparece no site depois de salvo.</p></div>
  <div class="panel"><h2>2. Ligar um grupo ou uma pessoa</h2>
    <p class="note" style="margin:0 0 10px">Dica: crie no Telegram um grupo por setor (ex.: "JCN Vendas", "JCN Financeiro", "JCN RH"), adicione o robô ao grupo e ligue o grupo aqui. Todos do grupo recebem.</p>
    <div class="grid2"><label class="field"><span>Nome (para você reconhecer)</span><input id="tgNome" value="${esc(f.nome)}" placeholder="Ex.: Grupo Financeiro"></label>
      <label class="field"><span>É de uma pessoa da equipe? (para os avisos pessoais dela)</span><select id="tgPerfil"><option value="">Não, é um grupo</option>${pessoas.map(x => `<option value="${esc(x.id)}" ${x.id === f.perfil ? 'selected' : ''}>${esc(x.nome)} (${esc(PAPEIS[x.papel])})</option>`).join('')}</select></label></div>
    <fieldset class="res"><legend>O que recebe</legend>${Object.entries(SETORES_TG).map(([k, t]) => `<label class="opt-res"><input type="checkbox" class="tgSet" value="${k}" ${f.setores.includes(k) ? 'checked' : ''}> ${t}</label>`).join('')}</fieldset>
    <button class="btn sm" data-act="tg-codigo" ${st.token ? '' : 'disabled'}>Gerar código</button>${st.token ? '' : ' <span class="note">Primeiro salve o código do robô.</span>'}
    ${blocoCodigo(ui.tgCod)}</div>
  <div class="panel"><h2>3. Quem recebe (${ds.length})</h2>
    ${ds.length ? `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Nome</th><th>Tipo</th><th>Recebe</th><th>Avisos pessoais de</th><th>Ativo</th><th></th></tr></thead><tbody>
      ${ds.map(d => `<tr><td><b>${esc(d.nome)}</b></td><td>${d.tipo === 'grupo' ? 'Grupo' : 'Pessoa'}</td>
        <td>${Object.entries(SETORES_TG).map(([k, t]) => `<label class="check tg-ck"><input type="checkbox" data-chg="tg-set" data-id="${esc(d.id)}" data-k="${k}" ${d.setores.includes(k) ? 'checked' : ''}> ${t}</label>`).join('')}</td>
        <td>${d.perfil_id ? esc((user(d.perfil_id) || {}).nome || '—') : '—'}</td>
        <td><input type="checkbox" class="toggle" data-chg="tg-ativo" data-id="${esc(d.id)}" ${d.ativo ? 'checked' : ''} aria-label="${esc(d.nome)} ativo"></td>
        <td><button class="btn ghost sm" data-act="tg-teste" data-id="${esc(d.id)}">Enviar teste</button> <button class="btn danger sm" data-act="tg-rem" data-id="${esc(d.id)}" data-confirm="Confirmar remover">Remover</button></td></tr>`).join('')}</tbody></table></div>`
      : '<p class="note" style="margin:0">Ninguém ligado ainda.</p>'}</div>
  ${painelCvTG(st, ds)}
  <div class="panel"><h2>Quais avisos são enviados</h2><ul class="tg-lista">
    <li><b>Vendas:</b> pedido novo (venda interna, e-commerce e loja do site), pagamento confirmado, pedido enviado, loja que virou cliente.</li>
    <li><b>Financeiro:</b> PIX para conferir, boleto para aprovar e, às 8h, as parcelas que vencem no dia ou estão atrasadas.</li>
    <li><b>RH:</b> currículo novo, reunião em 1 hora e em 15 minutos, e às 8h as reuniões do dia.</li>
    <li><b>Pessoais:</b> o pagamento confirmado ou recusado dos pedidos da pessoa. Quem não ligou o próprio Telegram recebe isso no grupo de Vendas.</li></ul></div>`;
}
// currículos mandados em foto no grupo do RH: o que falta e se a função do Supabase está respondendo
function painelCvTG(st, ds) {
  const temRH = ds.some(d => d.ativo && (d.setores.includes('rh') || d.setores.includes('tudo'))), cv = st.cv, s = cv && cv.status;
  const est = !cv ? ['Ainda não chegou nenhuma foto', ''] : s >= 200 && s < 300 ? ['Funcionando', 'ok'] : s === 404 ? ['Falta criar a função', 'warn'] : s === 401 ? ['Falta desligar a verificação de JWT', 'warn'] : s ? ['A função respondeu com erro ' + s, 'bad'] : ['Esperando a resposta', 'info'];
  return `<div class="panel" id="painelCvTG"><h2>Currículos por foto no grupo do RH ${chip(est)}</h2>
    <p class="note" style="margin:0 0 8px">Foto ou PDF de currículo mandado no grupo do RH vira um currículo no site, com o arquivo guardado. A legenda da foto vira o nome (e o WhatsApp, a cidade e o e-mail, se estiverem escritos). Fotos do mesmo álbum, ou mandadas logo em seguida sem legenda, viram páginas do mesmo currículo.${st.cv_total ? ` Já chegaram ${st.cv_total} por aqui.` : ''}</p>
    ${!temRH ? '<p class="note"><b>Primeiro ligue o grupo do RH</b> no passo 2, marcando "RH".</p>' : ''}
    <ol class="tg-passos"><li>No Telegram, deixe o robô como <b>administrador do grupo do RH</b> (sem isso o Telegram não entrega as fotos para ele).</li>
      <li>No Supabase: <b>Edge Functions → Deploy a new function → Via Editor</b>, nome <code>curriculo-telegram</code>, cole o código do arquivo <b>curriculo-telegram.ts</b> e clique em Deploy.</li>
      <li>Na função criada, abra <b>Details</b> e desligue <b>"Verify JWT"</b> (ou "Enforce JWT Verification"). Quem protege a função é um segredo guardado no cofre do banco.</li></ol>
    ${cv ? `<p class="note" style="margin:6px 0 0">Última foto recebida em ${dtHora(cv.em)}${s && !(s >= 200 && s < 300) && cv.corpo ? ` · resposta: ${esc(String(cv.corpo).slice(0, 120))}` : ''}.</p>` : ''}</div>`;
}
function dMeuTG(dr, u) {
  const m = meuTG(u);
  return `<h2 class="dt">Meus avisos no Telegram</h2>
  ${m ? `<p>${chip(['Ligado', 'ok'])} Os seus avisos pessoais chegam no Telegram (${esc(m.nome)}).</p>` : '<p>Ligue o seu Telegram para receber o aviso de pagamento dos seus pedidos. Os retornos de ligação aparecem no site, na tela Ligações.</p>'}
  ${m ? '' : `<button class="btn" data-act="tg-meu-codigo">Gerar meu código</button>${blocoCodigo(dr.cod)}`}
  <div class="foot"><button class="btn ghost" data-act="fechar">Fechar</button></div>`;
}
Object.assign(acts, {
  'tg-token': async () => {
    const v = ($('#tgToken') || {}).value || ''; if (!v.trim()) return toast('Cole o código do robô que o BotFather mandou.');
    try { await API.tgToken(v.trim()); toast('Código do robô salvo.'); renderApp(); } catch (err) { toast(msgErro(err)); }
  },
  'tg-codigo': async () => {
    const nome = $('#tgNome').value.trim(), perfil = $('#tgPerfil').value, setores = $$('.tgSet:checked').map(x => x.value);
    ui.tgNovo = { nome, perfil, setores };
    if (!nome && !perfil) return toast('Dê um nome para reconhecer este grupo.');
    if (!setores.length && !perfil) return toast('Marque o que este grupo recebe.');
    try { const c = await API.tgCodigo(nome || (user(perfil) || {}).nome, setores, perfil || null); ui.tgCod = { codigo: c, grupo: !perfil }; renderApp(); }
    catch (err) { toast(msgErro(err)); }
  },
  'tg-meu-codigo': async () => { const u = eu(); try { const c = await API.tgCodigo(u.nome, [], u.id); ui.drawer.cod = { codigo: c }; renderDrawer(); } catch (err) { toast(msgErro(err)); } },
  'tg-copiar': e => { try { navigator.clipboard.writeText(e.dataset.t); toast('Copiado.'); } catch (x) { toast(e.dataset.t); } },
  'tg-teste': async e => { try { await API.tgTeste(e.dataset.id); toast('Mensagem de teste na fila: chega em até 1 minuto.'); } catch (err) { toast(msgErro(err)); } },
  'tg-rem': async e => { try { await API.tgSalvar(e.dataset.id, null); renderApp(); toast('Removido.'); } catch (err) { toast(msgErro(err)); } },
  'meu-tg': () => { ui.drawer = { tipo: 'meu-tg' }; renderDrawer(); }
});
Object.assign(chgs, {
  'tg-set': async e => { const d = tg().destinos.find(x => x.id === e.dataset.id); if (!d) return; const s = new Set(d.setores); e.checked ? s.add(e.dataset.k) : s.delete(e.dataset.k); try { await API.tgSalvar(d.id, { setores: [...s] }); renderApp(); } catch (err) { toast(msgErro(err)); } },
  'tg-ativo': async e => { try { await API.tgSalvar(e.dataset.id, { ativo: e.checked }); renderApp(); } catch (err) { toast(msgErro(err)); } }
});

/* ---------- Orçamentos das ligações (administração e vendedores) ----------
   O vendedor monta o orçamento na hora da ligação (ou depois, pela ficha da loja), com os itens e o preço
   combinado. Dentro do orçamento, a aba "Por que não foi concluído" guarda o motivo e o que aconteceu.
   O orçamento fica na base da loja e entra no relatório de ligações. */
const SIT_ORC = { aberto: ['Em aberto', 'info'], concluido: ['Fechado', 'ok'], nao_concluido: ['Não fechado', 'bad'] };
const MOTIVOS = { preco: 'Preço alto', frete: 'Frete caro', prazo: 'Prazo de entrega', pagamento: 'Forma de pagamento', concorrente: 'Comprou de outro fornecedor',
  sem_estoque: 'Faltou o produto', desistiu: 'Desistiu da compra', sem_resposta: 'Não respondeu mais', outro: 'Outro motivo' };
const orcs = () => crm().orcamentos || [];
const orcDe = id => orcs().find(o => o.id === id);
const orcsDe = pid => orcs().filter(o => o.prospect_id === pid);
// Desconto do PIX (atualização 15): 5% sobre o subtotal dos itens, avulsos inclusive (o frete não entra). O percentual fica gravado no orçamento:
// o desconto não acumula e o orçamento antigo continua com o total que tinha até a condição ser trocada e salva de novo.
const PIX_DESC = 5;
const subtotalOrc = o => dinheiro((o.itens || []).reduce((s, i) => s + (Number(i.quantidade) || 0) * (Number(i.preco_unit) || 0), 0));
const descPctOrc = o => Number(o.desconto_pct) > 0 && !ehEcom(o) ? PIX_DESC : 0;
const descontoOrc = o => dinheiro(subtotalOrc(o) * descPctOrc(o) / 100);
const totalOrc = o => dinheiro(subtotalOrc(o) - descontoOrc(o));
const totaisOrc = (d, onde) => `<div class="orc-totais" id="orcTotais-${onde}">${descPctOrc(d) ? `<p class="orc-linha">Subtotal <b id="orcSubtotal-${onde}">${brl(subtotalOrc(d))}</b></p>
    <p class="orc-linha orc-desc">Desconto PIX (${PIX_DESC}%) <b id="orcDesconto-${onde}">− ${brl(descontoOrc(d))}</b></p>` : ''}
    <p class="orc-total">Total <b id="orcTotal-${onde}">${brl(totalOrc(d))}</b></p></div>`;
// Fechado (atualização 26): não muda mais, nem para a administração; ela pode reabrir. O fechamento não gera pedido.
const fechadoOrc = o => o.situacao === 'concluido' || !!o.pedido_id;
const podeOrc = (o, u) => u && !(o.id && fechadoOrc(o)) && !(o.id && o.tabela === 'ecommerce' && !podeEcom()) && (u.papel === 'admin' || (['vendedor', 'representante'].includes(u.papel) && (!o.id || o.vendedor_id === u.id)));
const itemVazio = () => ({ produto_id: '', descricao: '', codigo: '', quantidade: 1, preco_unit: 0 });
const novoOrc = pid => ({ id: '', prospect_id: pid || '', desconto_pct: 0, situacao: 'aberto', validade: somaDias(hojeISO(), 7), obs: '', motivo: '', motivo_detalhe: '', itens: [], aba: 'itens' });
const rascunhoOrc = o => ({ id: o.id, numero: o.numero, prospect_id: o.prospect_id, ligacao_id: o.ligacao_id, vendedor_id: o.vendedor_id, criado_em: o.criado_em, situacao: o.situacao, validade: o.validade || '', obs: o.obs || '',
  regiao: tabelaDoRascunho(o), tabela: o.tabela || '', desconto_pct: Number(o.desconto_pct) || 0,
  motivo: o.motivo || '', motivo_detalhe: o.motivo_detalhe || '', itens: o.itens.length ? o.itens.map(i => ({ produto_id: i.produto_id || '', descricao: i.descricao, codigo: i.codigo || '', quantidade: i.quantidade, preco_unit: i.preco_unit, livre: !i.produto_id, meta_semanal: !!i.meta_semanal, meta_por_nome: i.meta_por_nome || '', meta_em: i.meta_em || '' })) : [], aba: o.situacao === 'nao_concluido' ? 'motivo' : 'itens' });
const chipOrc = k => chip(SIT_ORC[k] || [k, '']);
const orcDraft = onde => onde === 'oe' ? ui.orcEd : onde === 'ped' ? ui.pedido : onde === 'lig' ? ui.lig && ui.lig.orc : ui.drawer && ui.drawer.tipo === 'orcamento' ? ui.drawer.draft : null;
const redesenharOrc = onde => onde === 'lig' || onde === 'ped' || onde === 'oe' ? renderApp() : renderDrawer();
// Tabela de Preço do orçamento (as regiões da tela "Preços por região"): a vendedora escolhe uma, nenhuma vem marcada no orçamento novo.
// Orçamento já gravado: a tabela guardada nele, ou a que os preços dos itens já seguem. Sem tabela, os preços não aparecem e não dá para gravar.
// Representante com produtos escolhidos: os valores dele, sem tabela.
const ufOrc = (d, onde) => onde === 'lig' ? String((ui.lig || {}).uf || '').trim().toUpperCase() : (d.cliente && ufDeCidade(d.cliente.cidade)) || ((d.cliente ? null : prospectDe(d.prospect_id)) || {}).uf || '';
const segue = (d, r) => { const its = d.itens.filter(i => i.produto_id && prod(i.produto_id) && prod(i.produto_id).preco > 0); return its.length > 0 && its.every(i => Math.abs((+i.preco_unit || 0) - comPct(prod(i.produto_id).preco, r.pct)) < 0.005); };
// Tabela E-commerce (atualização 28): preço fechado por produto, sem a % das regiões; só os produtos dela, só PIX e sem os 5%.
// Os preços só chegam (state.ecom) para quem tem a permissão no cadastro de usuários; o banco confere tudo de novo ao gravar.
const TAB_ECOM = { id: 'ecommerce', nome: 'E-commerce', pct: 0, ufs: [] };
const ecom = () => state.ecom || {};
const podeEcom = () => Object.keys(ecom()).length > 0;
const ehEcom = o => o.regiao !== undefined ? o.regiao === TAB_ECOM.id : o.tabela === 'ecommerce';
const tabelasOrc = d => podeEcom() || (d && ehEcom(d)) ? [...regioes(), TAB_ECOM] : regioes();
const avisoForaEcom = nome => `"${nome}" não faz parte da tabela E-commerce. Este produto não pode entrar neste orçamento.`;
const precoOrc = (p, d, onde, meta) => { if (!ehEcom(d)) return comPct(p.preco, pctOrc(d, onde)); const e = ecom()[p.id]; return !e ? 0 : meta && e.metaPreco ? e.metaPreco : e.preco; };
const usaTabela = onde => onde !== 'ped' && !repCat() && regioes().length > 0;
const regOrc = d => d.regiao === TAB_ECOM.id ? TAB_ECOM : d.regiao ? regioes().find(r => r.id === d.regiao) || null : null;
const pctOrc = (d, onde) => usaTabela(onde) ? (regOrc(d) || {}).pct || 0 : 0;
const semTabela = (d, onde) => usaTabela(onde) && !regOrc(d);
const AVISO_TABELA = 'Selecione uma Tabela de Preço para visualizar os preços.';
function tabelaDoRascunho(o) {                                     // ao abrir um orçamento gravado
  if (o.tabela === 'ecommerce') return TAB_ECOM.id;
  if (o.regiao_id && regioes().some(r => r.id === o.regiao_id)) return o.regiao_id;
  const r = regioes().find(x => segue(o, x)); return r ? r.id : undefined;
}
function notaRegiao(d, onde, so) {
  if (!usaTabela(onde)) return '';
  const uf = ufOrc(d, onde), r = regOrc(d), daUF = uf ? regiaoDaUF(uf) : null;
  return `<div class="orc-reg${r ? '' : ' falta'}" data-onde="${onde}" style="margin:0 0 12px">
    ${onde === 'oe' ? '' : '<p class="leg" style="margin:0 0 6px"><b>Tabela de Preço</b></p>'}
    <div class="pk-cats tab-preco" role="radiogroup" aria-label="Tabela de Preço">${tabelasOrc(d).map(x => `<button class="chip${r && x.id === r.id ? ' on' : ''}" role="radio" data-act="orc-reg" data-id="${esc(x.id)}" data-onde="${onde}" aria-checked="${!!r && x.id === r.id}" ${so ? 'disabled' : ''}>${esc(x.nome)}</button>`).join('')}</div>
    ${d.avisoTab ? `<p class="err" role="alert" style="margin:8px 0 0">${esc(d.avisoTab)}</p>` : ''}
    <p class="note" style="margin:6px 0 0">${r === TAB_ECOM ? `Tabela <b>E-commerce</b>: preço fechado por produto, só para os produtos desta tabela. Pagamento somente no PIX, sem parcelamento, e o preço já é o final.${podeEcom() ? '' : ' <b>Você não tem permissão para usar esta tabela: o orçamento abre só para consulta.</b>'}` : r ? `Preços pela tabela <b>${esc(r.nome)}</b>. Ao trocar a tabela, os preços dos itens e o total mudam junto.` : `<b>${AVISO_TABELA}</b>`}
      ${daUF && r !== TAB_ECOM && (!r || daUF.id !== r.id) ? ` O cliente é de ${esc(uf)}: a tabela desse estado é <b>${esc(daUF.nome)}</b>.` : ''}</p></div>`;
}
// a cidade/UF do cliente mudou: refaz o quadro da tabela (a dica do estado) sem tirar o foco de quem digita. A tabela não muda sozinha.
function regiaoNaTela(d, onde) {
  const so = !podeOrc(d, eu()), x = document.createElement('div'), n = document.querySelector(`.orc-reg[data-onde="${onde}"]`);
  if (n) { x.innerHTML = notaRegiao(d, onde, so); n.replaceWith(...x.childNodes); }
}
const resumoItens = o => (o.itens || []).map(i => `${i.quantidade}× ${i.descricao}`).join(', ');
function avisoOrc() {
  return crm().orcIndisponivel ? `<p class="note" style="margin:8px 0 0"><b>Falta um passo no banco para os orçamentos:</b> rode o arquivo <b>atualizacao-3.sql</b> no Supabase (SQL Editor, colar tudo, Run).</p>` : '';
}

/* o editor do orçamento: o mesmo na tela de ligações e na gaveta. Duas abas: os itens e o motivo de não ter sido concluído */
function orcEditor(d, onde, so) {
  const ativos = state.catalogo.produtos.filter(p => p.ativo && !p.fora), dis = so ? 'disabled' : '', aba = d.aba || 'itens', id = x => `${x}-${onde}`;
  const opcoes = it => `<option value="">Escolha o produto</option>${state.catalogo.categorias.map(c => { const g = ativos.filter(a => a.cat === c.id); return g.length ? `<optgroup label="${esc(c.nome)}">${g.map(a => `<option value="${esc(a.id)}" ${a.id === it.produto_id ? 'selected' : ''}>${esc(rotulo(a))}${a.codigo ? ' · ' + esc(a.codigo) : ''}</option>`).join('')}</optgroup>` : ''; }).join('')}
    ${repCat() ? '' : `<option value="__livre" ${it.livre && !it.produto_id ? 'selected' : ''}>Outro item (escrever)</option>`}`;
  const itensV = d.itens.filter(it => it.produto_id || it.livre || (it.descricao || '').trim());
  const linhas = d.itens.map((it, i) => !(it.produto_id || it.livre || (it.descricao || '').trim()) ? '' : `<div class="orc-item">
      <div class="orc-prod">${it.produto_id || !it.livre ? `<div class="orc-desc"><b>${esc(it.descricao || 'Item')}</b>${it.codigo ? `<small>${esc(it.codigo)}</small>` : ''}</div>`
        : `<input class="inp" aria-label="Descrição do item ${i + 1}" placeholder="Descreva o item" data-oi="descricao" data-i="${i}" data-onde="${onde}" value="${esc(it.descricao)}" ${dis}>`}</div>
      <label class="orc-n"><span>Qtd.</span><input class="inp" type="number" min="1" max="9999" step="1" inputmode="numeric" data-oi="quantidade" data-i="${i}" data-onde="${onde}" value="${esc(it.quantidade)}" ${dis}></label>
      <label class="orc-n"><span>Preço un. (R$)</span><input class="inp" type="number" min="0" step="0.01" inputmode="decimal" data-oi="preco_unit" data-i="${i}" data-onde="${onde}" value="${esc(it.preco_unit)}" ${so || ehEcom(d) ? 'disabled' : ''}></label>
      <span class="orc-sub" data-sub="${i}">${brl((+it.quantidade || 0) * (+it.preco_unit || 0))}</span>
      ${so ? '' : `<button class="btn ghost sm" data-act="orc-item-rem" data-i="${i}" data-onde="${onde}" aria-label="Tirar o item ${i + 1}">×</button>`}${metaItem(d, it, i, onde, so)}</div>`).join('');
  const sit = d.situacao || 'aberto';
  return `<div class="tabs orc-abas" role="tablist">
      <button role="tab" aria-selected="${aba === 'itens'}" data-act="orc-aba" data-aba="itens" data-onde="${onde}">Itens do orçamento</button>
      <button role="tab" aria-selected="${aba === 'motivo'}" data-act="orc-aba" data-aba="motivo" data-onde="${onde}">Por que não fechou${d.situacao === 'nao_concluido' ? ' •' : ''}</button></div>
    ${aba === 'itens' ? `${onde === 'oe' ? '' : notaRegiao(d, onde, so)}${itensV.length ? `<div class="orc-itens">${linhas}</div>` : `<p class="note" style="margin:0 0 8px">Nenhum item ainda. Escolha os produtos abaixo.</p>`}
      ${so ? '' : montador(d, onde)}
      ${totaisOrc(d, onde)}
      <div class="grid2"><label class="field"><span>Válido até</span><input type="date" data-oe="validade" data-onde="${onde}" value="${esc(d.validade)}" ${dis}></label>
        <label class="field"><span>Situação</span><select data-oe="situacao" data-onde="${onde}" ${dis}>${Object.entries(SIT_ORC).filter(([k]) => k !== 'concluido' || sit === 'concluido').map(([k, [t]]) => `<option value="${k}" ${k === sit ? 'selected' : ''}>${t}</option>`).join('')}</select></label></div>
      <label class="field" style="margin-top:10px"><span>Observações do orçamento</span><textarea rows="2" data-oe="obs" data-onde="${onde}" ${dis}>${esc(d.obs)}</textarea></label>`
    : `<p class="note" style="margin:0 0 10px">Se a loja não fechou, escolha o motivo e escreva o que aconteceu. O orçamento passa a contar como <b>não concluído</b> no relatório.</p>
      <label class="field"><span>Motivo</span><select data-oe="motivo" data-onde="${onde}" ${dis}><option value="">Ainda não sei / foi concluído</option>${Object.entries(MOTIVOS).map(([k, t]) => `<option value="${k}" ${k === d.motivo ? 'selected' : ''}>${t}</option>`).join('')}</select></label>
      <label class="field" style="margin-top:10px"><span>Por que não fechou</span><textarea rows="5" data-oe="motivo_detalhe" data-onde="${onde}" placeholder="Ex.: achou o frete caro para Rio Preto; o concorrente fez R$ 200 a menos no FF011; pediu para ver de novo no mês que vem." ${dis}>${esc(d.motivo_detalhe)}</textarea></label>
      <p class="note" style="margin:8px 0 0">Situação agora: ${chipOrc(sit)}</p>`}`;
}
// Programa de Metas (tabela E-commerce): quem faz o orçamento assinala a meta no item. Não há controle de volume; fica gravado quem assinalou.
function metaItem(d, it, i, onde, so) {
  if (!ehEcom(d)) return ''; const e = ecom()[it.produto_id]; if (!it.meta_semanal && !(e && e.metaPreco)) return '';
  const quem = it.meta_semanal && it.meta_por_nome ? ` <span class="note">Preço de meta assinalado por <b>${esc(it.meta_por_nome)}</b>${it.meta_em ? ' em ' + dtHora(it.meta_em) : ''}.</span>` : '';
  return `<div class="orc-meta"><label class="check"><input type="checkbox" data-act="orc-meta" data-i="${i}" data-onde="${onde}" ${it.meta_semanal ? 'checked' : ''} ${so ? 'disabled' : ''}><span><b>Meta semanal</b>${e && e.metaPreco ? ` (${e.metaQtd} un. por semana): ${brl(e.metaPreco)} no lugar de ${brl(e.preco)}` : ''}</span></label>${quem}</div>`;
}
/* montador do orçamento: escolhe o produto com cliques, depois a grelha (obrigatória) e o forno (opcional) */
function montador(d, onde) {
  const k = d.pick || (d.pick = { cat: 'colors', busca: '', modelo: '', sel: '', forno: '', qtd: 1 });
  const ec = onde !== 'ped' && ehEcom(d), ativos = ec ? vendaveis().filter(p => ecom()[p.id]).sort((a, b) => ecom()[a.id].ordem - ecom()[b.id].ordem) : vendaveis();
  const u = eu(), pct = pctOrc(d, onde), sem = semTabela(d, onde), pv = v => sem ? 0 : comPct(v, pct), pp = p => ec ? precoOrc(p, d, onde) : pv(p.preco);
  const de = (a, x) => `data-act="${a}" data-onde="${onde}"${x || ''}`;
  if (k.modelo) {
    const g = modelos(ativos).find(m => m.some(p => p.id === k.modelo)) || [], p0 = g[0];
    if (!p0) { k.modelo = ''; return montador(d, onde); }
    if (g.length === 1) k.sel = p0.id;
    const at = g.find(p => p.id === k.sel), p = at || p0, fs = (ec ? [] : fornosDe(p, 'base', u)).map(f => ({ ...f, preco: pv(f.preco) })), fa = fs.find(f => f.p.id === k.forno);
    if (!fa) k.forno = '';
    const tot = at ? (pp(at) + (fa ? fa.preco : 0)) * (k.qtd || 1) : 0;
    return `<div class="mont" id="mont-${onde}"><div class="mont-top"><button class="linkbtn" ${de('pk-voltar')}>← Voltar aos produtos</button></div>
      <div class="mont-sel"><div class="ph">${fotoDe(p, p.nome)}</div><div><h4>${esc(p.nome)}</h4>
        ${g.length > 1 ? `<p class="leg">1. Escolha a grelha <span class="opc obr">obrigatória</span></p><div class="pk-ops">${g.map(x => `<button class="pk-op${x.id === k.sel ? ' sel' : ''}" ${de('pk-grelha', ` data-id="${esc(x.id)}"`)} aria-pressed="${x.id === k.sel}"><b>${esc(GRELHAS[x.grelha] || detalhe(x))}</b><small>${esc(x.codigo || '')}</small>${sem ? '' : `<span>${precoTxt(pp(x))}</span>`}</button>`).join('')}</div>`
          : `<p class="leg">${grelhaDe(p) ? `Grelha: <b>${esc(grelhaDe(p))}</b> (única deste modelo)` : esc(detalhe(p) || '')} · ${esc(p.codigo || '')} ${sem ? '' : ` · <b>${precoTxt(pp(p))}</b>`}</p>`}
        ${fs.length ? `<p class="leg">${g.length > 1 ? '2. ' : ''}Forno <span class="opc">opcional</span></p><div class="pk-ops">
          <button class="pk-op${fa ? '' : ' sel'}" ${de('pk-forno', ' data-id=""')} aria-pressed="${!fa}"><b>Sem forno</b></button>
          ${fs.map(f => `<button class="pk-op${f === fa ? ' sel' : ''}" ${de('pk-forno', ` data-id="${esc(f.p.id)}"`)} aria-pressed="${f === fa}"><b>${esc(nomeForno(f.p, true))}</b><small>${esc(f.p.codigo || '')}</small>${sem ? '' : `<span>+ ${brl(f.preco)}</span>`}</button>`).join('')}</div>`
          : ec ? (ecom()[p.id].metaPreco ? `<p class="note">Tem preço de meta: ${brl(ecom()[p.id].metaPreco)} para ${ecom()[p.id].metaQtd} un. por semana. Depois de adicionar, assinale "Meta semanal" no item.</p>` : '')
          : ehFogao(p) ? `<p class="note">${specDe(p, 'forno interno') || specDe(p, 'forno') ? 'Este fogão já vem com forno.' : 'Este modelo não leva forno avulso.'}</p>` : ''}
        <div class="pk-fim"><div class="qty"><button ${de('pk-qtd', ' data-d="-1"')} aria-label="Diminuir">−</button><b class="pk-q">${k.qtd || 1}</b><button ${de('pk-qtd', ' data-d="1"')} aria-label="Aumentar">+</button></div>
          <button class="btn" ${de('pk-add')} ${at && !sem && (onde !== 'ped' || at.preco > 0) ? '' : 'disabled'}>${sem ? 'Selecione a Tabela de Preço' : !at ? 'Escolha a grelha' : onde === 'ped' && !(at.preco > 0) ? 'Sem preço na tabela' : `Adicionar ${onde === 'ped' ? 'ao pedido' : 'ao orçamento'} · ${brl(tot)}`}</button></div>
      </div></div></div>`;
  }
  const q = (k.busca || '').trim().toLowerCase(), cats = state.catalogo.categorias.filter(c => c.ativa !== false && ativos.some(p => p.cat === c.id));
  const acha = p => (p.nome + ' ' + (p.codigo || '') + ' ' + (p.cor || '')).toLowerCase().includes(q) || ativos.some(x => x.grupo && x.grupo === p.grupo && (x.codigo || '').toLowerCase().includes(q));
  const base = ativos.filter(p => q ? acha(p) : ec || p.cat === k.cat), lista = modelos(ec ? base : filtrarFogao(base, k));
  const fora = ec && q ? vendaveis().filter(p => !ecom()[p.id] && acha(p)).slice(0, 24) : [];          // fora da tabela E-commerce: aparece na busca, mas não entra
  return `<div class="mont" id="mont-${onde}">${sem ? `<p class="err" style="margin:0 0 8px">${AVISO_TABELA}</p>` : ''}${k.aviso ? `<p class="err" role="alert" id="pkAviso" style="margin:0 0 8px">${esc(k.aviso)}</p>` : ''}<div class="mont-top"><b>Adicionar produto${ec ? ' da tabela E-commerce' : ''}</b>
      <input class="inp" type="search" placeholder="Buscar por nome ou código" data-pk="busca" data-onde="${onde}" value="${esc(k.busca)}" aria-label="Buscar produto">
      ${onde === 'ped' || ec ? '' : `<button class="btn ghost sm" ${de('pk-livre')}>Item avulso (escrever)</button>`}</div>
    ${q || ec ? '' : `<div class="pk-cats">${cats.map(c => `<button class="chip${c.id === k.cat ? ' on' : ''}" ${de('pk-cat', ` data-id="${esc(c.id)}"`)}>${esc(c.nome)}</button>`).join('')}</div>`}
    ${ec ? '' : chipsFogao(base, k, 'pk-ff', ` data-onde="${onde}"`)}
    <div class="pk-grid">${lista.slice(0, 60).map(g => { const p = g[0], mn = Math.min(...g.map(x => pp(x) > 0 ? pp(x) : ec || !(x.preco > 0) ? Infinity : 0)), fo = !ec && g.some(x => (x.fornos || []).length), mt = ec && ecom()[p.id].metaPreco;
      return `<button class="pk-card" ${de('pk-modelo', ` data-id="${esc(p.id)}"`)}><span class="ph">${fotoDe(p, '')}</span><b>${esc(p.cat === 'colors' ? `${p.nome} (${p.cor})` : p.nome)}</b>
        <small>${esc(g.map(x => x.codigo).filter(Boolean).join(' · '))}</small><span class="pk-pr">${sem ? '' : isFinite(mn) ? (g.length > 1 ? 'a partir de ' : '') + brl(mn) : 'Preço a definir'}${g.length > 1 ? ' · 2 grelhas' : ''}${fo ? ' · forno opcional' : ''}</span>${mt ? `<small>Meta semanal: ${brl(mt)}</small>` : ''}</button>`; }).join('') || `<p class="note">${ec ? 'Nenhum produto da tabela E-commerce nesta busca.' : 'Nenhum produto encontrado.'}</p>`}</div>
    ${fora.length ? `<p class="leg" style="margin:12px 0 6px"><b>Fora da tabela E-commerce</b> (não entram neste orçamento)</p><div class="pk-grid pk-fora">${fora.map(p => `<button class="pk-card" ${de('pk-fora', ` data-id="${esc(p.id)}"`)}><b>${esc(p.nome)}</b><small>${esc(p.codigo || '')}</small></button>`).join('')}</div>` : ''}</div>`;
}
// confere o rascunho antes de gravar; devolve a mensagem de erro ou ''
const repCat = () => !!state.repCat && !!eu() && eu().papel === 'representante';
function problemaOrc(d) {
  const itens = d.itens.filter(i => i.produto_id || (i.descricao || '').trim());
  if (semTabela(d, d.cliente ? 'oe' : 'dr') && !d.pedido_id) return 'Selecione a Tabela de Preço do orçamento antes de salvar.';
  if (!itens.length) return 'Coloque pelo menos um item no orçamento.';
  if (ehEcom(d)) { if (!podeEcom()) return 'Você não tem permissão para usar a tabela E-commerce.'; const f = itens.find(i => !ecom()[i.produto_id]); if (f) return avisoForaEcom(f.descricao || 'Item'); }
  if (itens.some(i => !(+i.quantidade >= 1))) return 'Informe a quantidade de cada item.';
  if (itens.some(i => !(+i.preco_unit >= 0))) return 'Confira o preço dos itens.';
  if (repCat() && !d.pedido_id) {                       // representante com produtos escolhidos: só os dele, nunca abaixo do valor liberado
    const fora = itens.find(i => { const p = prod(i.produto_id); return !p || p.fora; });
    if (fora) return `"${fora.descricao || 'Item sem produto'}" não está entre os seus produtos. Escolha um produto da sua lista.`;
    const baixo = itens.find(i => +i.preco_unit < prod(i.produto_id).preco - 0.001);
    if (baixo) return `O valor de ${baixo.descricao} não pode ficar abaixo de ${brl(prod(baixo.produto_id).preco)}.`;
  }
  if (d.situacao === 'nao_concluido' && !d.motivo) return 'Na aba "Por que não fechou", escolha o motivo.';
  return '';
}
const corpoOrc = d => ({ tabela: ehEcom(d) ? 'ecommerce' : '', ...(ehEcom(d) ? { forma_pagamento: 'pix' } : {}), regiao_id: repCat() || !regioes().length ? undefined : ehEcom(d) ? null : (regOrc(d) || {}).id || null, id: d.id || '', prospect_id: d.prospect_id, ligacao_id: d.ligacao_id || '', situacao: d.situacao, validade: d.validade || '', obs: d.obs, motivo: d.situacao === 'nao_concluido' ? d.motivo : '', motivo_detalhe: d.situacao === 'nao_concluido' ? d.motivo_detalhe : '',
  itens: d.itens.filter(i => i.produto_id || (i.descricao || '').trim()).map(i => ({ produto_id: i.produto_id, descricao: i.descricao.trim(), codigo: i.codigo, quantidade: Math.round(+i.quantidade), preco_unit: +i.preco_unit || 0, meta_semanal: ehEcom(d) && !!i.meta_semanal })) });

/* gaveta do orçamento */
function dOrcamento(dr, u) {
  const d = dr.draft, p = prospectDe(d.prospect_id); if (!p) return '';
  const so = !podeOrc(d, u), adm = u.papel === 'admin';
  return `<h2 class="dt">${d.id ? `Orçamento nº ${esc(d.numero)}` : 'Novo orçamento'}</h2>
  <p class="note"><button class="linkbtn" data-act="abrir-prospect" data-id="${esc(p.id)}"><b>${esc(p.loja)}</b></button> · ${esc(p.cidade)}/${esc(p.uf)}${p.comprador ? ' · ' + esc(p.comprador) : ''}
    ${d.id ? `<br>Feito em ${dataBR(diaDe(d.criado_em))} por ${esc(nomeVend(d.vendedor_id))}` : ''}</p>
  ${d.id && fechadoOrc(d) ? histOrc(d) : so ? '<p class="note">Só quem fez o orçamento ou a administração pode alterá-lo.</p>' : ''}
  ${orcEditor(d, 'dr', so)}
  <p class="err" role="alert" ${dr.erro ? '' : 'hidden'}>${esc(dr.erro || '')}</p>
  <div class="foot">${so ? '' : `<button class="btn" data-act="orc-salvar">${d.id ? 'Salvar orçamento' : 'Criar orçamento'}</button>`}
    ${d.id ? `<a class="btn ghost" href="https://wa.me/55${esc(p.telefone)}?text=${encodeURIComponent(textoOrc(d, p))}" target="_blank" rel="noopener">Enviar pelo WhatsApp</a>` : ''}
    ${d.id ? `<button class="btn ghost" data-act="oe-abrir" data-id="${esc(d.id)}">${fechadoOrc(d) ? 'Abrir completo (PDF)' : 'Abrir completo (PDF e fechar)'}</button>` : ''}
    <button class="btn ghost" data-act="fechar">Fechar</button>
    ${adm && d.id && !fechadoOrc(d) ? `<button class="btn danger" data-act="orc-apagar" data-confirm="Confirmar: apagar orçamento">Apagar</button>` : ''}</div>`;
}
// quem fechou e quem reabriu, com data, hora, forma de pagamento e valor (vem do banco: a tela só mostra)
const formaTxt = h => h.forma_pagamento === 'boleto' ? `boleto parcelado (${(h.boleto_dias || []).join('/')} dias)` : h.forma_pagamento === 'pix' ? (Number(h.desconto_pct) > 0 ? `PIX com ${PIX_DESC}% de desconto` : 'PIX') : 'forma de pagamento a combinar';
function histOrc(d) {
  const h = (orcDe(d.id) || {}).historico || []; if (!h.length) return '';
  return `<div class="note" id="histOrc" style="margin:0 0 12px">${h.map(x => `<div><b>${x.acao === 'fechado' ? 'Fechado' : 'Reaberto'}</b> em ${dtHora(x.em)} por <b>${esc(x.por_nome || '—')}</b>${x.acao === 'fechado' ? `: ${esc(formaTxt(x))}, total de <b>${brl(x.total)}</b>` : ''}</div>`).join('')}</div>`;
}
function textoOrc(d, p) {
  return [`Olá${p.comprador ? ', ' + p.comprador : ''}! Segue o orçamento nº ${d.numero} da JCN Gourmet:`, '']
    .concat(d.itens.filter(i => i.descricao).map(i => `• ${i.quantidade}× ${i.descricao}${i.codigo ? ' (' + i.codigo + ')' : ''}: ${brl(i.quantidade * i.preco_unit)}`))
    .concat([''], descPctOrc(d) ? [`Subtotal: ${brl(subtotalOrc(d))}`, `Desconto PIX (${PIX_DESC}%): − ${brl(descontoOrc(d))}`] : [], [`Total: ${brl(totalOrc(d))}`], d.validade ? [`Válido até ${dataBR(d.validade)}.`] : [], d.obs ? [d.obs] : []).join('\n');
}

/* lista de orçamentos (tela de ligações e ficha da loja) */
function tabelaOrcs(lista, mostraLoja) {
  return `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Nº</th><th>Data</th>${mostraLoja ? '<th>Loja</th>' : ''}<th>Vendedor</th><th>Itens</th><th class="num">Total</th><th>Situação</th></tr></thead><tbody>
    ${lista.map(o => { const p = prospectDe(o.prospect_id) || {}; return `<tr><td><button class="linkbtn" data-act="abrir-orc" data-id="${esc(o.id)}"><b>${esc(o.numero)}</b></button></td><td>${dataBR(diaDe(o.criado_em))}</td>
      ${mostraLoja ? `<td><button class="linkbtn" data-act="abrir-orc" data-id="${esc(o.id)}"><b>${esc(p.loja || '—')}</b></button><div class="note">${esc(p.cidade || '')}${p.uf ? '/' + esc(p.uf) : ''}</div></td>` : ''}
      <td>${esc(nomeVend(o.vendedor_id))}</td><td class="trat">${esc(resumoItens(o))}</td><td class="num">${brl(totalOrc(o))}</td>
      <td>${chipOrc(o.situacao)}${o.motivo ? `<div class="note">${esc(MOTIVOS[o.motivo] || '')}</div>` : ''}</td></tr>`; }).join('')}</tbody></table></div>`;
}
function painelOrcs(u) {
  if (crm().indisponivel) return '';
  const f = ui.orcF || 'aberto', adm = u.papel === 'admin', base = orcs().filter(o => adm || o.vendedor_id === u.id);
  const lista = base.filter(o => f === 'todos' || o.situacao === f).slice(0, 60);
  const n = k => base.filter(o => o.situacao === k).length;
  return `<div class="panel" id="painelOrc"><div class="galtop" style="margin:0 0 10px"><h2 style="margin:0">${adm ? 'Orçamentos da equipe' : 'Meus orçamentos'}</h2>
      <button class="btn ghost sm" data-act="nav" data-view="orcamentos">Ver todos e gerar PDF</button></div>
    ${avisoOrc()}
    <div class="bar" role="group" aria-label="Situação dos orçamentos">${[['aberto', 'Em aberto'], ['nao_concluido', 'Não fechados'], ['concluido', 'Fechados'], ['todos', 'Todos']].map(([k, t]) =>
      `<button class="btn sm ${f === k ? '' : 'ghost'}" data-act="orc-f" data-f="${k}">${t} (${k === 'todos' ? base.length : n(k)})</button>`).join('')}</div>
    ${lista.length ? tabelaOrcs(lista, true) : `<p class="note" style="margin:0">${base.length ? 'Nenhum orçamento nesta situação.' : 'Nenhum orçamento ainda. Use "Adicionar orçamento" ao registrar uma ligação.'}</p>`}</div>`;
}

/* relatório: orçamentos do período (administração) */
function relOrcs(de, ate, r) {
  if (crm().orcIndisponivel) return `<div class="panel"><h2>Orçamentos</h2>${avisoOrc()}</div>`;
  const ls = orcs().filter(o => { const d = diaDe(o.criado_em), p = prospectDe(o.prospect_id) || {}; return d >= de && d <= ate && (!r.vendedor || o.vendedor_id === r.vendedor) && (!r.cidade || (p.cidade + '/' + p.uf) === r.cidade); });
  if (!ls.length) return `<div class="panel" id="relOrc"><h2>Orçamentos</h2><p class="note" style="margin:0">Nenhum orçamento neste período.</p></div>`;
  const soma = k => ls.filter(o => !k || o.situacao === k).reduce((s, o) => s + totalOrc(o), 0), conta = k => ls.filter(o => o.situacao === k).length;
  const nc = ls.filter(o => o.situacao === 'nao_concluido'), mot = Object.keys(MOTIVOS).map(k => [k, nc.filter(o => o.motivo === k)]).filter(x => x[1].length).sort((a, b) => b[1].length - a[1].length);
  const tile = (rot, v, sub) => `<div class="tile"><span class="t-rot">${rot}</span><b class="t-val">${v}</b><span class="t-sub">${sub}</span></div>`;
  return `<div class="panel" id="relOrc"><h2>Orçamentos</h2>
    <div class="tiles">${tile('Orçamentos', ls.length, brl(soma()) + ' no total')}${tile('Fechados', conta('concluido'), brl(soma('concluido')))}
      ${tile('Não fechados', conta('nao_concluido'), brl(soma('nao_concluido')))}${tile('Em aberto', conta('aberto'), brl(soma('aberto')))}</div>
    ${mot.length ? `<h3>Por que não fecharam</h3><div class="tbl-wrap"><table class="tbl" id="relMotivos"><thead><tr><th>Motivo</th><th class="num">Orçamentos</th><th class="num">Valor</th><th>O que foi escrito</th></tr></thead><tbody>
      ${mot.map(([k, os]) => `<tr><td><b>${esc(MOTIVOS[k])}</b></td><td class="num">${os.length}</td><td class="num">${brl(os.reduce((s, o) => s + totalOrc(o), 0))}</td>
        <td class="trat">${os.filter(o => o.motivo_detalhe).slice(0, 3).map(o => `<button class="linkbtn" data-act="abrir-orc" data-id="${esc(o.id)}">nº ${esc(o.numero)}</button> ${esc(o.motivo_detalhe)}`).join('<br>')}</td></tr>`).join('')}</tbody></table></div>` : ''}
    <h3>Orçamentos do período</h3>${tabelaOrcs(ls.slice(0, 200), true)}
    <div class="bar" style="margin:10px 0 0"><button class="btn ghost sm" data-act="orc-csv">Baixar orçamentos em planilha</button></div></div>`;
}
/* ---------- ações ---------- */
Object.assign(acts, {
  'lig-orc': () => { if (!ui.lig.orc) ui.lig.orc = novoOrc(); renderApp(); const s = $('#orcLig'); if (s) s.scrollIntoView({ block: 'start' }); },
  'lig-orc-tirar': () => { delete ui.lig.orc; renderApp(); },
  'orc-aba': e => { const d = orcDraft(e.dataset.onde); if (!d) return; d.aba = e.dataset.aba; redesenharOrc(e.dataset.onde); },
  'orc-item-add': e => { const d = orcDraft(e.dataset.onde); if (!d) return; d.itens.push(itemVazio()); redesenharOrc(e.dataset.onde); },
  'orc-item-rem': e => { const d = orcDraft(e.dataset.onde); if (!d) return; d.itens.splice(+e.dataset.i, 1); d.avisoTab = ''; redesenharOrc(e.dataset.onde); },
  'orc-novo': e => { ui.drawer = { tipo: 'orcamento', draft: novoOrc(e.dataset.id) }; renderDrawer(); },
  'abrir-orc': e => { const o = orcDe(e.dataset.id); if (!o) return; ui.drawer = { tipo: 'orcamento', draft: rascunhoOrc(o) }; renderDrawer(); },
  'orc-f': e => { ui.orcF = e.dataset.f; renderApp(); },
  'orc-reg-aplicar': e => { const onde = e.dataset.onde, d = orcDraft(onde); if (!d) return; if (ehEcom(d)) return; const pct = pctOrc(d, onde);
    d.itens.forEach(i => { const p = i.produto_id && prod(i.produto_id); if (p && p.preco > 0) i.preco_unit = comPct(p.preco, pct); }); redesenharOrc(onde); toast('Preços atualizados para a região do cliente.'); },
  'orc-salvar': async () => {
    const dr = ui.drawer, d = dr.draft, u = eu(); if (!podeOrc(d, u) || ui.ocupado) return;
    const m = problemaOrc(d); if (m) { dr.erro = m; if (/motivo/.test(m)) d.aba = 'motivo'; return renderDrawer(); }
    ui.ocupado = true;
    try { const r = await API.salvarOrcamento(corpoOrc(d)); const o = orcDe(r.id); dr.draft = o ? rascunhoOrc(o) : d; dr.erro = ''; refresh(); toast(d.id ? 'Orçamento salvo.' : `Orçamento nº ${r.numero} criado.`); }
    catch (err) { dr.erro = msgErro(err); renderDrawer(); } finally { ui.ocupado = false; }
  },
  'orc-apagar': async () => { if (eu().papel !== 'admin') return; try { await API.apagarOrcamento(ui.drawer.draft.id); fecharDrawer(); renderApp(); toast('Orçamento apagado.'); } catch (err) { toast(msgErro(err)); } },
  'orc-csv': () => { const r = ui.relLig || {}, [de, ate] = faixaLig(r.per || 'semana');
    baixarCSV('orcamentos.csv', [['Nº', 'Data', 'Vendedor', 'Loja', 'Cidade', 'UF', 'Telefone', 'Itens', 'Total', 'Situação', 'Motivo', 'Por que não foi concluído', 'Válido até', 'Observações']]
      .concat(orcs().filter(o => { const d = diaDe(o.criado_em), p = prospectDe(o.prospect_id) || {}; return d >= de && d <= ate && (!r.vendedor || o.vendedor_id === r.vendedor) && (!r.cidade || (p.cidade + '/' + p.uf) === r.cidade); })
        .map(o => { const p = prospectDe(o.prospect_id) || {}; return [o.numero, dataBR(diaDe(o.criado_em)), nomeVend(o.vendedor_id), p.loja, p.cidade, p.uf, telFmt(p.telefone || ''), resumoItens(o), totalOrc(o).toFixed(2).replace('.', ','), SIT_ORC[o.situacao][0], MOTIVOS[o.motivo] || '', o.motivo_detalhe, o.validade ? dataBR(o.validade) : '', o.obs]; }))); }
});
const pk = e => { const d = orcDraft(e.dataset.onde); if (d && d.pick) d.pick.aviso = ''; return d && d.pick ? [d, d.pick] : [null, null]; };
const pkVolta = onde => { redesenharOrc(onde); const m = $(`#mont-${onde}`); if (m && m.getBoundingClientRect().top < 0) m.scrollIntoView({ block: 'start' }); };
Object.assign(acts, {
  'pk-ff': e => { const [d, k] = pk(e); if (!d) return; k[e.dataset.k] = e.dataset.v; redesenharOrc(e.dataset.onde); },
  'pk-cat': e => { const [d, k] = pk(e); if (!d) return; k.cat = e.dataset.id; redesenharOrc(e.dataset.onde); },
  'pk-modelo': e => { const [d, k] = pk(e); if (!d) return; Object.assign(k, { modelo: e.dataset.id, sel: '', forno: '', qtd: 1 }); pkVolta(e.dataset.onde); },
  'pk-fora': e => { const [d, k] = pk(e), p = prod(e.dataset.id); if (!d || !p) return; k.aviso = avisoForaEcom(rotulo(p)); redesenharOrc(e.dataset.onde); toast(`${rotulo(p)} não faz parte da tabela E-commerce.`); },
  'orc-meta': e => { const onde = e.dataset.onde, d = orcDraft(onde), it = d && d.itens[+e.dataset.i], p = it && prod(it.produto_id); if (!p || !ehEcom(d) || !podeOrc(d, eu()) || !(ecom()[p.id] || {}).metaPreco) return redesenharOrc(onde);
    it.meta_semanal = e.checked; it.meta_por_nome = e.checked ? eu().nome : ''; it.meta_em = ''; it.preco_unit = precoOrc(p, d, onde, e.checked); redesenharOrc(onde);
    toast(e.checked ? `Meta semanal: ${rotulo(p)} a ${brl(it.preco_unit)}.` : `Meta retirada: ${rotulo(p)} a ${brl(it.preco_unit)}.`); },
  'pk-voltar': e => { const [d, k] = pk(e); if (!d) return; k.modelo = ''; pkVolta(e.dataset.onde); },
  'pk-grelha': e => { const [d, k] = pk(e); if (!d) return; k.sel = e.dataset.id; redesenharOrc(e.dataset.onde); },
  'pk-forno': e => { const [d, k] = pk(e); if (!d) return; k.forno = e.dataset.id; redesenharOrc(e.dataset.onde); },
  'pk-qtd': e => { const [d, k] = pk(e); if (!d) return; k.qtd = Math.min(999, Math.max(1, (k.qtd || 1) + +e.dataset.d)); redesenharOrc(e.dataset.onde); },
  'pk-livre': e => { const d = orcDraft(e.dataset.onde); if (!d) return; d.itens = d.itens.filter(i => i.produto_id || (i.descricao || '').trim() || i.livre); d.itens.push({ ...itemVazio(), livre: true }); redesenharOrc(e.dataset.onde);
    const ins = $$(`[data-oi=descricao][data-onde="${e.dataset.onde}"]`); if (ins.length) ins[ins.length - 1].focus(); },
  'pk-add': e => {
    const [d, k] = pk(e); if (!d) return; const p = prod(k.sel); if (!p) return;
    if (semTabela(d, e.dataset.onde)) return toast(AVISO_TABELA);
    const ec = e.dataset.onde !== 'ped' && ehEcom(d); if (ec && !ecom()[p.id]) { k.modelo = ''; k.aviso = avisoForaEcom(rotulo(p)); return redesenharOrc(e.dataset.onde); }
    const q = k.qtd || 1, f = !ec && k.forno && prod(k.forno);
    if (e.dataset.onde === 'ped') {                                   // pedido: itens com o código e a quantidade
      if (!(p.preco > 0)) return;
      d.itens = d.itens.filter(i => i.produto);
      const por = x => { const ja = d.itens.find(i => i.produto === x.id); if (ja) ja.qtd = (+ja.qtd || 0) + q; else d.itens.push({ produto: x.id, qtd: q }); };
      por(p); if (f) por(f); Object.assign(k, { modelo: '', sel: '', forno: '', qtd: 1 });
      renderApp(); return toast(`${q} × ${rotulo(p)}${f ? ' + forno' : ''} no pedido.`);
    }
    d.itens = d.itens.filter(i => i.produto_id || (i.descricao || '').trim());
    const por = (x) => { const ja = d.itens.find(i => i.produto_id === x.id); if (ja) ja.quantidade = (+ja.quantidade || 0) + q; else d.itens.push({ produto_id: x.id, descricao: rotulo(x), codigo: x.codigo || '', quantidade: q, preco_unit: precoOrc(x, d, e.dataset.onde) }); };
    por(p); if (f) por(f);
    Object.assign(k, { modelo: '', sel: '', forno: '', qtd: 1 });
    redesenharOrc(e.dataset.onde); toast(`${q} × ${rotulo(p)}${f ? ' + forno' : ''} no orçamento.`);
  }
});
let tPk = null;
document.addEventListener('input', ev => { const t = ev.target; if (!t.dataset || t.dataset.pk !== 'busca') return; const d = orcDraft(t.dataset.onde); if (!d || !d.pick) return;
  d.pick.busca = t.value; d.pick.aviso = ''; clearTimeout(tPk); tPk = setTimeout(() => { const onde = t.dataset.onde; redesenharOrc(onde); const i = $(`[data-pk=busca][data-onde="${onde}"]`); if (i) { i.focus(); i.setSelectionRange(i.value.length, i.value.length); } }, 300); });
Object.assign(chgs, { 'orc-todos': e => { ui.orcTodos = e.checked; renderApp(); } });
// digitação nos campos do orçamento: guarda no rascunho; o total se atualiza sem redesenhar (para não perder o cursor)
function campoOrc(t, final) {
  const onde = t.dataset.onde, d = orcDraft(onde); if (!d) return;
  if (t.dataset.oe) {
    d[t.dataset.oe] = t.value;
    if (t.dataset.oe === 'motivo' && final) { if (t.value) d.situacao = 'nao_concluido'; else if (d.situacao === 'nao_concluido') d.situacao = 'aberto'; redesenharOrc(onde); }
    if (t.dataset.oe === 'motivo_detalhe' && final && t.value.trim() && d.situacao !== 'nao_concluido' && !d.motivo) { d.motivo = 'outro'; d.situacao = 'nao_concluido'; redesenharOrc(onde); }
    if (t.dataset.oe === 'situacao' && final) redesenharOrc(onde);
    return;
  }
  const it = d.itens[+t.dataset.i], k = t.dataset.oi; if (!it) return;
  if (k === 'produto_id') {
    if (!final) return;
    if (t.value === '__livre') Object.assign(it, { produto_id: '', descricao: '', codigo: '', livre: true });
    else { const p = prod(t.value); Object.assign(it, p ? { produto_id: p.id, descricao: rotulo(p), codigo: p.codigo || '', preco_unit: precoOrc(p, d, onde), livre: false } : itemVazio()); }
    return redesenharOrc(onde);
  }
  it[k] = k === 'descricao' ? t.value : t.value === '' ? '' : Number(t.value);
  const sub = t.closest('.orc-item') && t.closest('.orc-item').querySelector('.orc-sub'); if (sub) sub.textContent = brl((+it.quantidade || 0) * (+it.preco_unit || 0));
  const tot = $(`#orcTotais-${onde}`); if (tot) tot.outerHTML = totaisOrc(d, onde);
  if (onde === 'oe') planoNaTela(d);
}
document.addEventListener('input', ev => { const t = ev.target; if (t.dataset && (t.dataset.oe || t.dataset.oi)) campoOrc(t, false); });
// região do preço escolhida no orçamento: os itens do cadastro passam para a tabela + a % dela
Object.assign(acts, { 'orc-reg': e => { const onde = e.dataset.onde, d = orcDraft(onde); if (!d || !podeOrc(d, eu())) return;
  const nova = e.dataset.id, era = ehEcom(d); if (!(nova === TAB_ECOM.id ? podeEcom() : regioes().some(r => r.id === nova))) return;
  d.avisoTab = '';
  if (nova === TAB_ECOM.id) {                                       // só entra na E-commerce com todos os itens da tabela dela
    const fora = d.itens.filter(i => (i.produto_id || i.livre || (i.descricao || '').trim()) && !ecom()[i.produto_id]);
    if (fora.length) { d.avisoTab = `Para usar a tabela E-commerce, tire antes ${fora.length > 1 ? 'os itens que não fazem' : 'o item que não faz'} parte dela: ${fora.map(i => i.descricao || 'item avulso').join(', ')}.`; redesenharOrc(onde); return toast('Há produto que não faz parte da tabela E-commerce.'); }
    if (d.pick) Object.assign(d.pick, { modelo: '', sel: '', forno: '', busca: '' });
  }
  d.regiao = nova; d.erro = ''; if (ui.drawer && ui.drawer.draft === d) ui.drawer.erro = ''; const ec = ehEcom(d);
  if (ec !== era) {                                                 // E-commerce: só PIX, sem os 5%. Saindo dela, o PIX volta a ter o desconto
    d.itens.forEach(i => { i.meta_semanal = false; i.meta_por_nome = ''; i.meta_em = ''; });
    if (ec) { if (d.cliente) { d.forma = 'pix'; d.dias = []; } d.desconto_pct = 0; } else if (d.cliente) d.desconto_pct = d.forma === 'pix' ? PIX_DESC : 0;
    d.fechando = false; d.fecha = null; if (d.pick) d.pick.aviso = '';
  }
  d.itens.forEach(i => { const p = i.produto_id && prod(i.produto_id); if (p && (ec || era || p.preco > 0)) i.preco_unit = precoOrc(p, d, onde, i.meta_semanal); });
  redesenharOrc(onde); toast(`Tabela de Preço: ${regOrc(d).nome}.`); } });
document.addEventListener('change', ev => { const t = ev.target; if (t.dataset && (t.dataset.oe || t.dataset.oi)) campoOrc(t, true); });

/* ---------- Orçamentos (no lugar de "Lançar pedido") ----------
   O vendedor (ou representante) monta o orçamento para qualquer cliente, com os produtos por cliques,
   as condições de venda e o PDF caprichado para mandar ao cliente. "Em aberto" enquanto negocia;
   "Fechar orçamento" só marca como fechado, com quem fechou, quando, o valor e a forma de pagamento (atualização 26):
   não cria pedido nem manda nada para o financeiro. Só a administração reabre. */
const FORMAS_ORC = { a_combinar: 'A combinar', pix: `PIX (${PIX_DESC}% de desconto)`, boleto: 'Boleto parcelado' };
const FRETES_ORC = ['CIF (por conta da JCN)', 'FOB (por conta do cliente)', 'A combinar'];
const EMPRESA_PADRAO = { nome: 'JCN Gourmet', razao: '', cnpj: '', endereco: 'Rua Araraquara, 710 - Vila Rodrigues - Catanduva/SP', telefone: '(17) 99633-2037',
  whatsapp: '(17) 3522-3666', email: 'vendas@jcngourmet.com.br', site: 'www.jcngourmet.com.br', rodape: 'Fábrica de fogões industriais e da Linha Colors. Catanduva/SP.' };
const empresa = () => ({ ...EMPRESA_PADRAO, ...((state.conteudo || {}).empresa || {}) });
const CONTATO_VEND = 'jcn-contato-vendedor';
const lerContatoVend = () => { try { return localStorage.getItem(CONTATO_VEND) || ''; } catch (e) { return ''; } };
const clienteVazio = () => ({ nome: '', doc: '', contato: '', telefone: '', email: '', cidade: '' });
const nomeCliOrc = o => o.cliente_nome || (prospectDe(o.prospect_id) || {}).loja || '—';
const cidadeCliOrc = o => o.cliente_cidade || ((p => p ? `${p.cidade}/${p.uf}` : '')(prospectDe(o.prospect_id)));
const nomeVendOrc = id => { const u = eu(); return u && u.id === id ? u.nome : nomeVend(id); };
function novoOrcEd(pid) {
  const pr = pid ? prospectDe(pid) : null;
  return { ...novoOrc(pid), cliente: pr ? { nome: pr.loja, doc: '', contato: pr.comprador || '', telefone: telFmt(pr.telefone), email: pr.email || '', cidade: `${pr.cidade}/${pr.uf}` } : clienteVazio(),
    forma: 'a_combinar', dias: [], frete: '', prazo: '', vendedor_contato: lerContatoVend() };
}
function edDeOrc(o) {
  const pr = o.prospect_id ? prospectDe(o.prospect_id) : null;
  return { ...rascunhoOrc(o), cliente: { nome: nomeCliOrc(o) === '—' ? '' : nomeCliOrc(o), doc: o.cliente_doc || '', contato: o.cliente_contato || (pr || {}).comprador || '', telefone: telFmt(o.cliente_telefone || (pr || {}).telefone || ''),
    email: o.cliente_email || (pr || {}).email || '', cidade: cidadeCliOrc(o) }, forma: o.forma_pagamento || 'a_combinar', dias: o.boleto_dias || [], frete: o.frete || '', prazo: o.prazo_entrega || '',
    vendedor_contato: o.vendedor_contato || lerContatoVend(), pedido_id: o.pedido_id, fechado_em: o.fechado_em };
}
const corpoOrcCompleto = d => ({ ...corpoOrc(d), prospect_id: d.prospect_id || '', cliente_nome: d.cliente.nome.trim(), cliente_doc: d.cliente.doc.trim(), cliente_contato: d.cliente.contato.trim(),
  cliente_telefone: soDig(d.cliente.telefone), cliente_email: d.cliente.email.trim(), cliente_cidade: d.cliente.cidade.trim(), forma_pagamento: d.forma, boleto_dias: d.forma === 'boleto' ? d.dias : [], desconto_pct: d.forma === 'pix' ? descPctOrc(d) : 0,
  frete: d.frete.trim(), prazo_entrega: d.prazo.trim(), vendedor_contato: d.vendedor_contato.trim() });
function problemaOrcEd(d) {
  if (!d.prospect_id && d.cliente.nome.trim().length < 2) return 'Informe o nome do cliente.';
  if (d.cliente.email.trim() && !/^\S+@\S+\.\S+$/.test(d.cliente.email.trim())) return 'Confira o e-mail do cliente.';
  if (d.forma === 'boleto' && !d.dias.length) return 'Escolha os dias das parcelas do boleto.';
  return problemaOrc(d);
}

/* ---------- lista ---------- */
function vOrcamentos(u) {
  if (crm().orcIndisponivel) return `<h1>Orçamentos</h1>${avisoOrc()}`;
  if (ui.orcEd) return vOrcEditor(u, ui.orcEd);
  const f = ui.orcLista || (ui.orcLista = { sit: 'aberto', busca: '' }), adm = u.papel === 'admin', q = f.busca.trim().toLowerCase();
  const base = orcs().filter(o => adm || o.vendedor_id === u.id), n = k => base.filter(o => o.situacao === k).length;
  const lista = base.filter(o => (f.sit === 'todos' || o.situacao === f.sit) && (!q || [o.numero, nomeCliOrc(o), cidadeCliOrc(o), o.cliente_doc, adm ? nomeVend(o.vendedor_id) : ''].join(' ').toLowerCase().includes(q)));
  return `<h1>Orçamentos</h1><p class="sub">Monte o orçamento com cliques, gere o PDF para mandar ao cliente e, quando ele aprovar, feche o orçamento. Depois de fechado ele não muda mais; se precisar corrigir, a administração reabre.</p>
  ${adm ? painelEmpresaOrc() : ''}
  <div class="bar"><button class="btn" data-act="oe-novo">Novo orçamento</button><span class="grow"></span>
    <input class="inp" style="width:min(18rem,100%)" type="search" id="orcBusca" placeholder="Buscar cliente, cidade ou número" value="${esc(f.busca)}" aria-label="Buscar orçamento"></div>
  <div class="ff-cats" role="group" aria-label="Situação">${[['aberto', 'Em aberto'], ['concluido', 'Fechados'], ['nao_concluido', 'Não fechados'], ['todos', 'Todos']].map(([k, t]) =>
    `<button class="chip${f.sit === k ? ' on' : ''}" data-act="ol-sit" data-v="${k}">${t} (${k === 'todos' ? base.length : n(k)})</button>`).join('')}</div>
  ${lista.length ? `<div class="tbl-wrap"><table class="tbl" id="tblOrc"><thead><tr><th>Nº</th><th>Data</th><th>Cliente</th>${adm ? '<th>Vendedor</th>' : ''}<th class="num">Total</th><th>Situação</th><th></th></tr></thead><tbody>
    ${lista.slice(0, 200).map(o => `<tr><td><button class="linkbtn" data-act="oe-abrir" data-id="${esc(o.id)}"><b>${esc(o.numero)}</b></button></td><td>${dataBR(diaDe(o.criado_em))}</td>
      <td><button class="linkbtn" data-act="oe-abrir" data-id="${esc(o.id)}"><b>${esc(nomeCliOrc(o))}</b></button><div class="note">${esc(cidadeCliOrc(o))}${o.itens.length ? ' · ' + o.itens.length + (o.itens.length === 1 ? ' item' : ' itens') : ''}</div></td>
      ${adm ? `<td>${esc(nomeVend(o.vendedor_id))}</td>` : ''}<td class="num">${brl(totalOrc(o))}</td>
      <td>${chipOrc(o.situacao)}${o.pedido_id ? `<div class="note">${(p => p ? `<button class="linkbtn" data-act="abrir-pedido" data-id="${esc(p.id)}">pedido nº ${esc(p.numero)}</button>${p.cancelado ? ' <span class="bad-t">cancelado</span>' : ''}` : 'virou pedido')(state.pedidos.find(p => p.id === o.pedido_id))}</div>` : o.validade && o.situacao === 'aberto' && o.validade < hojeISO() ? '<div class="note bad-t">validade vencida</div>' : ''}</td>
      <td class="acoes"><button class="btn ghost sm" data-act="oe-pdf" data-id="${esc(o.id)}">PDF</button></td></tr>`).join('')}</tbody></table></div>`
    : `<div class="panel"><p class="note" style="margin:0">${base.length ? 'Nenhum orçamento nesta situação.' : 'Nenhum orçamento ainda. Clique em "Novo orçamento".'}</p></div>`}`;
}
function painelEmpresaOrc() {
  const e = empresa(), c = (k, t, ph = '') => `<label class="field"><span>${t}</span><input data-emp="${k}" value="${esc(e[k] || '')}" placeholder="${esc(ph)}"></label>`;
  return `<details class="panel" id="painelEmpresa"><summary><b>Dados da empresa no PDF</b> <span class="note">(nome, CNPJ, endereço e contatos que aparecem nos orçamentos)</span></summary>
    <div class="grid2" style="margin-top:10px">${c('nome', 'Nome da empresa')}${c('razao', 'Razão social', 'Opcional')}${c('cnpj', 'CNPJ', '00.000.000/0000-00')}${c('endereco', 'Endereço')}
      ${c('telefone', 'Telefone')}${c('whatsapp', 'WhatsApp')}${c('email', 'E-mail')}${c('site', 'Site')}</div>
    <label class="field" style="margin-top:10px"><span>Texto do rodapé</span><input data-emp="rodape" value="${esc(e.rodape || '')}"></label>
    <p class="note" style="margin:8px 0 0">As mudanças valem assim que você sai do campo.</p></details>`;
}

/* ---------- editor ---------- */
function vOrcEditor(u, d) {
  const so = !podeOrc(d, u), fechado = !!d.id && fechadoOrc(d), c = d.cliente, ped = d.pedido_id && state.pedidos.find(p => p.id === d.pedido_id);
  const cc = (k, t, extra = '') => `<label class="field"><span>${t}</span><input data-oc="${k}" value="${esc(c[k])}" ${extra} ${so ? 'disabled' : ''}></label>`;
  const fechando = d.fechando && !so;
  return `<div class="bar" style="margin:0 0 6px">${d.wpp ? '<button class="linkbtn" data-act="wz-orc-voltar">← Voltar para a conversa do WhatsApp</button>' : '<button class="linkbtn" data-act="oe-voltar">← Voltar para os orçamentos</button>'}</div>
  <h1>${d.id ? `Orçamento nº ${esc(d.numero)}` : 'Novo orçamento'} ${d.id ? chipOrc(d.situacao) : ''}</h1>
  <p class="sub">${d.id ? `Feito em ${dataBR(diaDe(d.criado_em))} por ${esc(nomeVendOrc(d.vendedor_id))}.` : 'Escolha o cliente, os produtos e as condições. Depois salve e gere o PDF para o cliente.'}
    ${d.pedido_id ? ` <b>Fechado${d.fechado_em ? ' em ' + dataBR(diaDe(d.fechado_em)) : ''}: virou o ${ped ? `<button class="linkbtn" data-act="abrir-pedido" data-id="${esc(ped.id)}">pedido nº ${esc(ped.numero)}</button>` : 'pedido'}.</b>` : ''}${fechado && !d.pedido_id ? ' <b>Está fechado e não muda mais.</b>' + (u.papel === 'admin' ? ' Para corrigir, use "Reabrir orçamento".' : ' Para corrigir, peça à administração para reabrir.') : ''}</p>
  ${d.id ? histOrc(d) : ''}
  <div class="panel"><h2>Cliente</h2>
    <div class="grid3">${cc('nome', 'Nome ou razão social *', 'maxlength="160"')}${cc('doc', 'CPF ou CNPJ', 'inputmode="numeric" maxlength="20"')}${cc('contato', 'Contato (comprador)', 'maxlength="120"')}
      ${cc('telefone', 'Telefone / WhatsApp', 'inputmode="tel"')}${cc('email', 'E-mail', 'type="email"')}${cc('cidade', 'Cidade/UF', 'placeholder="Ex.: Catanduva/SP"')}</div></div>
  ${usaTabela('oe') ? `<div class="panel" id="painelTabela"><h2>Tabela de Preço</h2>${notaRegiao(d, 'oe', so)}</div>` : ''}
  <div class="panel"><h2>Condições</h2>
    <div class="opts formas" role="radiogroup" aria-label="Forma de pagamento">${(ehEcom(d) ? [['pix', 'PIX (preço final, sem parcelamento)']] : Object.entries(FORMAS_ORC)).map(([k, t]) => `<label class="opt${d.forma === k ? ' sel' : ''}"><input type="radio" name="oeforma" value="${k}" data-act="oe-forma" ${d.forma === k ? 'checked' : ''} ${so ? 'disabled' : ''}><span class="on"><b>${t}</b></span></label>`).join('')}</div>
    ${ehEcom(d) ? '<p class="note" id="soPix">Na tabela E-commerce o pagamento é somente no PIX. O preço já é o final: não há parcelamento nem o desconto de 5%.</p>' : ''}
    ${d.forma === 'boleto' ? `<h3 class="sub3">Vencimento das parcelas, em dias</h3><div class="dias" role="group" aria-label="Dias das parcelas">${BOLETO_DIAS.map(x => `<label class="dia${d.dias.includes(x) ? ' on' : ''}"><input type="checkbox" data-act="oe-dia" data-d="${x}" ${d.dias.includes(x) ? 'checked' : ''} ${so ? 'disabled' : ''}>${x}</label>`).join('')}</div>
      <p class="note" id="planoBoleto"${d.dias.length ? '' : ' hidden'}>${textoPlano(d)}</p>` : ''}
    ${d.forma === 'pix' && !descPctOrc(d) && !so && !ehEcom(d) ? `<p class="note" id="pixSemDesc">Este orçamento foi salvo com PIX sem o desconto. <button class="linkbtn" data-act="oe-pix-desc">Aplicar o desconto de ${PIX_DESC}%</button></p>` : ''}
    ${d.forma === 'pix' && descPctOrc(d) ? `<p class="note">Desconto de ${PIX_DESC}% no PIX sobre o subtotal dos produtos (o frete não entra). Veja o total em Produtos.</p>` : ''}
    <div class="grid3" style="margin-top:10px"><label class="field"><span>Frete</span><select data-ox="frete" ${so ? 'disabled' : ''}><option value="">Escolha</option>${[...new Set([...FRETES_ORC, d.frete].filter(Boolean))].map(x => `<option ${x === d.frete ? 'selected' : ''}>${esc(x)}</option>`).join('')}</select></label>
      <label class="field"><span>Prazo de entrega</span><input data-ox="prazo" value="${esc(d.prazo)}" placeholder="Ex.: 15 dias úteis" maxlength="120" ${so ? 'disabled' : ''}></label>
      <label class="field"><span>Seu telefone/WhatsApp no PDF</span><input data-ox="vendedor_contato" value="${esc(d.vendedor_contato)}" placeholder="(17) 99999-9999" maxlength="120" ${so ? 'disabled' : ''}></label></div></div>
  <div class="panel"><h2>Produtos</h2>
    ${orcEditor(d, 'oe', so)}</div>
  ${fechando ? painelFechar(d) : ''}
  <p class="err" role="alert" id="oeErro" ${d.erro ? '' : 'hidden'}>${esc(d.erro || '')}</p>
  <div class="bar oe-acoes">${so ? '' : `<button class="btn" data-act="oe-salvar">${d.id ? 'Salvar orçamento' : 'Criar orçamento'}</button>`}
    ${d.wpp && !so ? `<button class="btn ok" data-act="wz-orc-enviar-ed">${d.id ? 'Salvar e enviar PDF pelo WhatsApp' : 'Criar e enviar PDF pelo WhatsApp'}</button>` : ''}
    <button class="btn ghost" data-act="oe-pdf">Gerar PDF</button>
    ${'share' in navigator ? '<button class="btn ghost" data-act="oe-share">Compartilhar PDF</button>' : ''}
    ${soDig(c.telefone).length >= 10 && d.id ? `<a class="btn ghost" href="https://wa.me/55${esc(soDig(c.telefone))}?text=${encodeURIComponent(`Olá${c.contato ? ', ' + c.contato : ''}! Segue o orçamento nº ${d.numero} da ${empresa().nome}, no valor de ${brl(totalOrc(d))}. Vou enviar o PDF aqui na conversa.`)}" target="_blank" rel="noopener">WhatsApp</a>` : ''}
    <span class="grow"></span>
    ${!so && d.id && d.situacao !== 'nao_concluido' && !fechando ? '<button class="btn ok" data-act="oe-fechar">Fechar orçamento</button>' : ''}
    ${u.papel === 'admin' && fechado && !d.pedido_id ? '<button class="btn" data-act="oe-reabrir" data-confirm="Confirmar: reabrir orçamento">Reabrir orçamento</button>' : ''}
    ${eu().papel === 'admin' && d.id && !fechado ? '<button class="btn danger" data-act="oe-apagar" data-confirm="Confirmar: apagar orçamento">Apagar</button>' : ''}</div>`;
}
const textoPlano = d => d.dias.length ? planoBoleto(totalOrc(d), d.dias, hojeISO()).map(x => `${x.n}ª em ${x.dias} dias: ${brl(x.valor)}`).join(' · ') : '';
function planoNaTela(d) { const n = $('#planoBoleto'); if (n && d.forma === 'boleto') n.textContent = textoPlano(d); }
// total na condição do fechamento: PIX tem o desconto (menos no orçamento antigo que já estava em PIX sem ele); boleto não. A mesma conta do banco.
const totalFecha = (d, forma) => totalOrc({ itens: d.itens, desconto_pct: forma === 'pix' && (d.forma !== 'pix' || descPctOrc(d)) ? PIX_DESC : 0 });
function painelFechar(d) {
  const f = d.fecha || (d.fecha = { forma: d.forma === 'boleto' ? 'boleto' : 'pix', dias: d.dias.slice() });
  if (ehEcom(d)) f.forma = 'pix';
  return `<div class="panel fechar-box" id="painelFechar"><h2>Fechar o orçamento nº ${esc(d.numero)}</h2>
    <p class="note" style="margin:0 0 10px">Confirme a forma de pagamento combinada com <b>${esc(d.cliente.nome || '')}</b>. O orçamento fecha em <b id="fcTotal">${brl(totalFecha(d, f.forma))}</b>, e o PDF passa a mostrar esta condição. Depois de fechado ele não muda mais: só a administração pode reabrir.</p>
    <div class="opts formas" role="radiogroup" aria-label="Pagamento do fechamento">
      <label class="opt${f.forma === 'pix' ? ' sel' : ''}"><input type="radio" name="fcforma" value="pix" data-act="fc-forma" ${f.forma === 'pix' ? 'checked' : ''}><span class="on"><b>PIX</b><small>${ehEcom(d) ? 'Preço final da tabela E-commerce, sem o desconto de 5%.' : d.forma === 'pix' && !descPctOrc(d) ? 'Sem o desconto, como está no orçamento.' : `Com ${PIX_DESC}% de desconto.`}</small></span></label>
      ${ehEcom(d) ? '' : `<label class="opt${f.forma === 'boleto' ? ' sel' : ''}"><input type="radio" name="fcforma" value="boleto" data-act="fc-forma" ${f.forma === 'boleto' ? 'checked' : ''}><span class="on"><b>Boleto parcelado</b><small>Sem o desconto do PIX.</small></span></label>`}</div>
    ${f.forma === 'boleto' ? `<div class="dias" role="group" aria-label="Dias das parcelas" style="margin-top:10px">${BOLETO_DIAS.map(x => `<label class="dia${f.dias.includes(x) ? ' on' : ''}"><input type="checkbox" data-act="fc-dia" data-d="${x}" ${f.dias.includes(x) ? 'checked' : ''}>${x}</label>`).join('')}</div>` : ''}
    <div class="bar" style="margin:12px 0 0"><button class="btn ok" data-act="oe-fechar-ok">Confirmar fechamento</button><button class="btn ghost" data-act="oe-fechar-nao">Cancelar</button></div></div>`;
}

/* ---------- PDF ---------- */
let jsPdfPronto = null;
function carregarJsPDF() {
  if (window.jspdf && window.jspdf.jsPDF && window.jspdf.jsPDF.API.autoTable) return Promise.resolve();
  const s = src => new Promise((ok, erro) => { const t = document.createElement('script'); t.src = src; t.onload = ok; t.onerror = () => erro(new Error('Não foi possível carregar o gerador de PDF.')); document.head.appendChild(t); });
  return jsPdfPronto || (jsPdfPronto = s('vendor/jspdf.umd.min.js').then(() => s('vendor/jspdf.plugin.autotable.min.js')).catch(e => { jsPdfPronto = null; throw e; }));
}
const fotosPdf = {};
function fotoParaPdf(p) {                                      // foto do produto em JPEG pequeno (o PDF não lê webp)
  const ref = p && (p.fotos || [])[0]; if (!ref) return Promise.resolve(null);
  if (ref in fotosPdf) return Promise.resolve(fotosPdf[ref]);
  return new Promise(ok => {
    const img = new Image(), fim = v => { fotosPdf[ref] = v; ok(v); }, t = setTimeout(() => fim(null), 6000);
    img.crossOrigin = 'anonymous';
    img.onload = () => { clearTimeout(t); try { const k = 240 / Math.max(img.naturalWidth, img.naturalHeight), c = document.createElement('canvas'); c.width = Math.round(img.naturalWidth * k); c.height = Math.round(img.naturalHeight * k);
      const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(img, 0, 0, c.width, c.height); fim({ d: c.toDataURL('image/jpeg', .85), r: c.width / c.height }); } catch (e) { fim(null); } };
    img.onerror = () => { clearTimeout(t); fim(null); };
    img.src = src(ref);
  });
}
async function pdfOrcamento(o) {
  await carregarJsPDF();
  const { jsPDF } = window.jspdf, doc = new jsPDF({ unit: 'mm', format: 'a4' }), E = empresa(), W = 210, M = 14, AZUL = [35, 59, 114], CINZA = [95, 92, 88], CLARO = [236, 235, 230];
  const cli = edDeOrc(o).cliente, itens = o.itens || [], fotos = await Promise.all(itens.map(i => fotoParaPdf(i.produto_id && prod(i.produto_id))));
  const vend = o.vendedor_id === (eu() || {}).id ? eu() : user(o.vendedor_id) || {}, total = totalOrc(o), txt = (s, x, y, op) => doc.text(String(s || ''), x, y, op);
  // cabeçalho
  doc.setFillColor(...AZUL); doc.rect(0, 0, W, 34, 'F');
  doc.setTextColor(255, 255, 255); doc.setFont('helvetica', 'bolditalic'); doc.setFontSize(30); txt('JCN', M, 19);
  doc.setFont('helvetica', 'bold'); doc.setFontSize(8.5); doc.setCharSpace(2.2); txt('GOURMET', M + 1, 25.5); doc.setCharSpace(0);
  doc.setFontSize(18); txt('ORÇAMENTO', W - M, 15, { align: 'right' });
  doc.setFont('helvetica', 'normal'); doc.setFontSize(10); txt(`Nº ${o.numero}`, W - M, 21.5, { align: 'right' });
  txt(`Emitido em ${dataBR(diaDe(o.criado_em))}${o.validade ? '  ·  válido até ' + dataBR(o.validade) : ''}`, W - M, 27.5, { align: 'right' });
  // dados da empresa
  doc.setTextColor(...CINZA); doc.setFontSize(8.2);
  const linhaEmp = [E.razao || E.nome, E.cnpj ? 'CNPJ ' + E.cnpj : '', E.endereco].filter(Boolean).join('  ·  '), contEmp = [E.telefone ? 'Tel. ' + E.telefone : '', E.whatsapp ? 'WhatsApp ' + E.whatsapp : '', E.email, E.site].filter(Boolean).join('  ·  ');
  txt(linhaEmp, M, 40); txt(contEmp, M, 44.5);
  // cliente e vendedor
  let y = 50; const caixa = (x, w, titulo, linhas) => { doc.setDrawColor(...CLARO); doc.setFillColor(247, 246, 242); doc.roundedRect(x, y, w, 30, 1.5, 1.5, 'FD');
    doc.setTextColor(...AZUL); doc.setFont('helvetica', 'bold'); doc.setFontSize(8); txt(titulo.toUpperCase(), x + 4, y + 6);
    doc.setTextColor(35, 31, 32); doc.setFontSize(10.5); txt(doc.splitTextToSize(linhas[0] || '', w - 8)[0], x + 4, y + 12);
    doc.setFont('helvetica', 'normal'); doc.setFontSize(8.6); linhas.slice(1).filter(Boolean).slice(0, 3).forEach((l, i) => txt(doc.splitTextToSize(l, w - 8)[0], x + 4, y + 17.5 + i * 4.3)); };
  caixa(M, 112, 'Cliente', [cli.nome, [cli.doc ? (soDig(cli.doc).length > 11 ? 'CNPJ ' : 'CPF ') + cli.doc : '', cli.cidade].filter(Boolean).join('  ·  '), [cli.contato ? 'A/C ' + cli.contato : '', cli.telefone].filter(Boolean).join('  ·  '), cli.email]);
  caixa(M + 116, W - 2 * M - 116, 'Vendedor', [vend.nome || nomeVendOrc(o.vendedor_id), o.vendedor_contato || '', vend.email && !/^loja-/.test(vend.email) ? vend.email : '', E.nome]);
  y += 36;
  // itens
  const temFoto = fotos.some(Boolean);
  doc.autoTable({ startY: y, margin: { left: M, right: M }, theme: 'grid',
    head: [[...(temFoto ? [''] : []), 'Código', 'Descrição', 'Qtd.', 'Unitário', 'Subtotal']],
    body: itens.map((i, k) => [...(temFoto ? [''] : []), i.codigo || '-', i.descricao, String(i.quantidade), brl(i.preco_unit), brl(i.quantidade * i.preco_unit)]),
    styles: { font: 'helvetica', fontSize: 9, cellPadding: 2.4, lineColor: [225, 223, 216], lineWidth: .2, textColor: [35, 31, 32], valign: 'middle' },
    headStyles: { fillColor: AZUL, textColor: 255, fontStyle: 'bold', fontSize: 8.6 }, alternateRowStyles: { fillColor: [250, 249, 246] },
    columnStyles: Object.assign(temFoto ? { 0: { cellWidth: 18, minCellHeight: 16 } } : {}, { [temFoto ? 1 : 0]: { cellWidth: 29, fontStyle: 'bold', fontSize: 8.4 }, [temFoto ? 3 : 2]: { halign: 'center', cellWidth: 14 }, [temFoto ? 4 : 3]: { halign: 'right', cellWidth: 26 }, [temFoto ? 5 : 4]: { halign: 'right', cellWidth: 28, fontStyle: 'bold' } }),
    didDrawCell: h => { if (temFoto && h.section === 'body' && h.column.index === 0) { const f = fotos[h.row.index]; if (f) { const a = Math.min(h.cell.width - 3, (h.cell.height - 3) * f.r), b = a / f.r; doc.addImage(f.d, 'JPEG', h.cell.x + (h.cell.width - a) / 2, h.cell.y + (h.cell.height - b) / 2, a, b); } } } });
  y = doc.lastAutoTable.finalY + 6;
  const novaPag = h => { if (y + h > 275) { doc.addPage(); y = 20; } };
  // total
  if (descPctOrc(o)) { novaPag(30); doc.setFont('helvetica', 'normal'); doc.setFontSize(9.5); doc.setTextColor(35, 31, 32);
    txt('Subtotal', W - M - 76, y + 4); txt(brl(subtotalOrc(o)), W - M - 4, y + 4, { align: 'right' });
    doc.setTextColor(25, 120, 60); doc.setFont('helvetica', 'bold'); txt(`Desconto PIX (${PIX_DESC}%)`, W - M - 76, y + 9.5); txt('- ' + brl(descontoOrc(o)), W - M - 4, y + 9.5, { align: 'right' }); y += 14; }
  novaPag(16); doc.setFillColor(...AZUL); doc.roundedRect(W - M - 80, y, 80, 14, 1.5, 1.5, 'F'); doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'normal'); doc.setFontSize(9); txt('TOTAL DO ORÇAMENTO', W - M - 76, y + 5.5); doc.setFont('helvetica', 'bold'); doc.setFontSize(15); txt(brl(total), W - M - 4, y + 10.8, { align: 'right' });
  doc.setTextColor(...CINZA); doc.setFont('helvetica', 'normal'); doc.setFontSize(8.4); txt(`${itens.reduce((s, i) => s + i.quantidade, 0)} ${itens.reduce((s, i) => s + i.quantidade, 0) === 1 ? 'unidade' : 'unidades'} · ${itens.length} ${itens.length === 1 ? 'item' : 'itens'}`, M, y + 8);
  y += 22;
  // condições
  const pag = o.forma_pagamento === 'boleto' && (o.boleto_dias || []).length ? `Boleto parcelado em ${o.boleto_dias.length}x (${o.boleto_dias.join('/')} dias): ` + planoBoleto(total, o.boleto_dias, diaDe(o.criado_em)).map(x => brl(x.valor)).join(' + ')
    : o.forma_pagamento === 'pix' ? (descPctOrc(o) ? `PIX, com ${PIX_DESC}% de desconto (- ${brl(descontoOrc(o))})` : 'PIX') : FORMAS_ORC[o.forma_pagamento || 'a_combinar'];
  const cond = [['Forma de pagamento', pag], ['Prazo de entrega', o.prazo_entrega || 'A combinar'], ['Frete', o.frete || 'A combinar'], ['Validade da proposta', o.validade ? 'Até ' + dataBR(o.validade) : 'A combinar']];
  novaPag(40); doc.setTextColor(...AZUL); doc.setFont('helvetica', 'bold'); doc.setFontSize(10); txt('CONDIÇÕES', M, y); y += 2;
  doc.setDrawColor(...AZUL); doc.setLineWidth(.4); doc.line(M, y, W - M, y); y += 5;
  doc.setFontSize(9);
  cond.forEach(([k, v]) => { const l = doc.splitTextToSize(v, W - 2 * M - 48); novaPag(l.length * 4.4 + 2); doc.setTextColor(...CINZA); doc.setFont('helvetica', 'bold'); txt(k, M, y); doc.setTextColor(35, 31, 32); doc.setFont('helvetica', 'normal'); txt(l, M + 48, y); y += l.length * 4.4 + 1.6; });
  if (o.obs) { y += 3; novaPag(14); doc.setTextColor(...AZUL); doc.setFont('helvetica', 'bold'); doc.setFontSize(10); txt('OBSERVAÇÕES', M, y); y += 2; doc.line(M, y, W - M, y); y += 5;
    doc.setTextColor(35, 31, 32); doc.setFont('helvetica', 'normal'); doc.setFontSize(9); const l = doc.splitTextToSize(o.obs, W - 2 * M); novaPag(l.length * 4.4); txt(l, M, y); y += l.length * 4.4; }
  // aceite
  y += 10; novaPag(26); doc.setDrawColor(150, 150, 150); doc.setLineWidth(.2);
  doc.line(M, y + 12, M + 78, y + 12); doc.line(W - M - 78, y + 12, W - M, y + 12);
  doc.setTextColor(...CINZA); doc.setFontSize(8.2); txt(`${vend.nome || nomeVendOrc(o.vendedor_id)} · ${E.nome}`, M, y + 16.5); txt('De acordo do cliente (assinatura e data)', W - M - 78, y + 16.5);
  // rodapé
  const n = doc.getNumberOfPages();
  for (let i = 1; i <= n; i++) { doc.setPage(i); doc.setDrawColor(...AZUL); doc.setLineWidth(.6); doc.line(M, 284, W - M, 284); doc.setFontSize(7.6); doc.setTextColor(...CINZA); doc.setFont('helvetica', 'normal');
    txt(`${E.nome}${E.rodape ? ' · ' + E.rodape : ''}`, M, 289); txt(`Orçamento nº ${o.numero} · página ${i} de ${n}`, W - M, 289, { align: 'right' }); }
  return doc.output('blob');
}
const nomePdfOrc = o => `Orcamento-JCN-${o.numero}-${nomeSeguro(nomeCliOrc(o)).replace(/\.[a-z0-9]+$/i, '').slice(0, 40)}.pdf`;
function baixarBlob(b, nome) { const url = URL.createObjectURL(b), a = document.createElement('a'); a.href = url; a.download = nome; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 8000); }
// grava o que está na tela antes do PDF (assim o PDF sai igual ao que a pessoa vê)
async function salvarOrcEd(silencioso) {
  const d = ui.orcEd, m = problemaOrcEd(d);
  if (m) { d.erro = m; if (/motivo/.test(m)) d.aba = 'motivo'; renderApp(); const x = $('#oeErro'); if (x) x.scrollIntoView({ block: 'center' }); return null; }
  try { localStorage.setItem(CONTATO_VEND, d.vendedor_contato.trim()); } catch (e) { }
  const r = await API.salvarOrcamento(corpoOrcCompleto(d)), o = orcDe(r.id);
  ui.orcEd = o ? { ...edDeOrc(o), pick: d.pick, wpp: d.wpp } : d; if (!silencioso) toast(d.id ? 'Orçamento salvo.' : `Orçamento nº ${r.numero} criado.`);
  renderApp(); return o;
}

/* ---------- ações ---------- */
Object.assign(acts, {
  'oe-novo': () => { ui.orcEd = novoOrcEd(); renderApp(); scrollTo(0, 0); },
  'oe-abrir': e => { const o = orcDe(e.dataset.id); if (!o) return; ui.orcEd = edDeOrc(o); ui.view = 'orcamentos'; fecharDrawer(); renderApp(); scrollTo(0, 0); },
  'oe-voltar': () => { ui.orcEd = null; renderApp(); scrollTo(0, 0); },
  'ol-sit': e => { ui.orcLista.sit = e.dataset.v; renderApp(); },
  // PIX: 5% de desconto (definido, nunca somado: clicar de novo não acumula). Outra condição: sem desconto.
  'oe-forma': e => { const d = ui.orcEd; if (ehEcom(d)) return renderApp(); d.forma = e.value; d.desconto_pct = d.forma === 'pix' ? PIX_DESC : 0; renderApp(); },
  'oe-pix-desc': () => { const d = ui.orcEd; if (d.forma === 'pix' && !ehEcom(d)) { d.desconto_pct = PIX_DESC; renderApp(); toast(`Desconto PIX de ${PIX_DESC}% aplicado. Salve o orçamento para gravar.`); } },
  'oe-dia': e => { const d = ui.orcEd, x = +e.dataset.d; d.dias = BOLETO_DIAS.filter(k => k === x ? e.checked : d.dias.includes(k)); renderApp(); },
  'oe-salvar': async () => { if (ui.ocupado) return; ui.ocupado = true; try { await salvarOrcEd(); } catch (err) { ui.orcEd.erro = msgErro(err); renderApp(); } finally { ui.ocupado = false; } },
  'oe-pdf': async e => {
    if (ui.ocupado) return; ui.ocupado = true;
    try { let o = e.dataset.id ? orcDe(e.dataset.id) : null;
      if (!o) { const d = ui.orcEd; o = d.pedido_id || !podeOrc(d, eu()) ? orcDe(d.id) : await salvarOrcEd(true); }
      if (!o) return; toast('Gerando o PDF…'); baixarBlob(await pdfOrcamento(o), nomePdfOrc(o)); toast('PDF do orçamento baixado.'); }
    catch (err) { toast(msgErro(err)); } finally { ui.ocupado = false; }
  },
  'oe-share': async () => {
    if (ui.ocupado) return; ui.ocupado = true;
    try { const d = ui.orcEd, o = d.pedido_id || !podeOrc(d, eu()) ? orcDe(d.id) : await salvarOrcEd(true); if (!o) return;
      const b = await pdfOrcamento(o), f = new File([b], nomePdfOrc(o), { type: 'application/pdf' });
      if (navigator.canShare && navigator.canShare({ files: [f] })) await navigator.share({ files: [f], title: `Orçamento nº ${o.numero}`, text: `Orçamento nº ${o.numero} da ${empresa().nome}` });
      else { baixarBlob(b, nomePdfOrc(o)); toast('Este aparelho não compartilha arquivos: o PDF foi baixado.'); } }
    catch (err) { if (err && err.name !== 'AbortError') toast(msgErro(err)); } finally { ui.ocupado = false; }
  },
  'oe-fechar': () => { const d = ui.orcEd; d.fechando = true; d.fecha = null; renderApp(); const p = $('#painelFechar'); if (p) p.scrollIntoView({ block: 'center' }); },
  'oe-fechar-nao': () => { ui.orcEd.fechando = false; renderApp(); },
  'fc-forma': e => { ui.orcEd.fecha.forma = e.value; renderApp(); },
  'fc-dia': e => { const f = ui.orcEd.fecha, x = +e.dataset.d; f.dias = BOLETO_DIAS.filter(k => k === x ? e.checked : f.dias.includes(k)); renderApp(); },
  'oe-fechar-ok': async () => {
    const d = ui.orcEd, f = d.fecha; if (ui.ocupado || !f) return;
    if (f.forma === 'boleto' && !f.dias.length) { d.erro = 'Escolha os dias das parcelas do boleto.'; return renderApp(); }
    ui.ocupado = true;
    try { const o = await salvarOrcEd(true); if (!o) return;
      const r = await API.fecharOrcamento(o.id, { forma_pagamento: f.forma, boleto_dias: f.forma === 'boleto' ? f.dias : [] });
      const n = orcDe(o.id); ui.orcEd = n ? edDeOrc(n) : null; renderApp(); scrollTo(0, 0); toast(`Orçamento nº ${r.numero} fechado em ${brl(Number(r.total))}.`); }
    catch (err) { ui.orcEd.erro = msgErro(err); renderApp(); } finally { ui.ocupado = false; }
  },
  'oe-reabrir': async () => {
    const d = ui.orcEd; if (ui.ocupado || eu().papel !== 'admin') return; ui.ocupado = true;
    try { await API.reabrirOrcamento(d.id); const n = orcDe(d.id); ui.orcEd = n ? edDeOrc(n) : null; renderApp(); scrollTo(0, 0); toast(`Orçamento nº ${d.numero} reaberto. Corrija, salve e feche de novo.`); }
    catch (err) { toast(msgErro(err)); } finally { ui.ocupado = false; }
  },
  'oe-apagar': async () => { if (eu().papel !== 'admin') return; try { await API.apagarOrcamento(ui.orcEd.id); ui.orcEd = null; renderApp(); toast('Orçamento apagado.'); } catch (err) { toast(msgErro(err)); } }
});
let tOb = null;
document.addEventListener('input', ev => {
  const t = ev.target, d = ui.orcEd;
  if (t.id === 'orcBusca') { ui.orcLista.busca = t.value; clearTimeout(tOb); tOb = setTimeout(() => { renderApp(); const i = $('#orcBusca'); if (i) { i.focus(); i.setSelectionRange(i.value.length, i.value.length); } }, 300); return; }
  if (!d || !t.dataset) return;
  if (t.dataset.oc) d.cliente[t.dataset.oc] = t.value;
  if ((t.dataset.oc || t.dataset.ox || t.dataset.oi || t.dataset.oe) && d.erro) { d.erro = ''; const x = $('#oeErro'); if (x) x.hidden = true; }
  if (t.dataset.ox) d[t.dataset.ox] = t.value;
});
document.addEventListener('change', ev => {
  const t = ev.target, d = ui.orcEd; if (!t.dataset) return;
  if (d && t.dataset.ox) d[t.dataset.ox] = t.value;
  if (d && t.dataset.oc === 'cidade' && usaTabela('oe')) regiaoNaTela(d, 'oe');      // outra cidade/UF: a região do orçamento pode mudar
  if (t.dataset.emp && eu() && eu().papel === 'admin') { state.conteudo.empresa = { ...empresa(), [t.dataset.emp]: t.value.trim() }; salvar('conteudo'); toast('Dados da empresa salvos.'); }
});

/* ---------- Atendimento pelo WhatsApp (fase 1) ----------
   Número oficial da JCN na WhatsApp Cloud API (Meta). As conversas novas entram na fila da Recepção (David),
   que pode responder, mandar orçamento e transferir para a vendedora, sem o cliente trocar de número.
   Quem vê o quê é decidido no banco (atualização 17): administradores veem tudo; vendedoras, só as conversas
   delas ou liberadas para o departamento delas; os demais perfis não têm o menu.
   O navegador nunca tem o token da Meta: ele grava o pedido de envio no banco e a função "wpp-api" manda. */
const WZ_STATUS = { nova: ['Nova', 'warn'], em_atendimento: ['Em atendimento', 'info'], aguardando_cliente: ['Aguardando cliente', ''], resolvida: ['Resolvida', 'ok'] };
const WZ_ETAPAS = [['novo', 'Novo'], ['em_atendimento', 'Em atendimento'], ['aguardando_cliente', 'Aguardando cliente'], ['orcamento_enviado', 'Orçamento enviado'], ['negociacao', 'Negociação'], ['fechado', 'Fechado'], ['perdido', 'Perdido']];
const WZ_FILTROS = [['novas', 'Novas'], ['minhas', 'Minhas'], ['sem', 'Sem responsável'], ['em_atendimento', 'Em atendimento'], ['aguardando_cliente', 'Aguardando cliente'], ['resolvida', 'Resolvidas'], ['todas', 'Todas']];
const WZ_TICK = { enviando: ['🕓', 'Enviando'], enviada: ['✓', 'Enviada'], entregue: ['✓✓', 'Entregue'], lida: ['✓✓', 'Lida'], erro: ['⚠', 'Erro'] };
const WZ_DIAS = [['1', 'Segunda'], ['2', 'Terça'], ['3', 'Quarta'], ['4', 'Quinta'], ['5', 'Sexta'], ['6', 'Sábado'], ['7', 'Domingo']];
const WZ_SOM = 'jcn-wpp-som';
const W = { pronto: false, conversas: [], contatos: {}, cetq: {}, msgs: [], midias: {}, notas: [], painel: null, presenca: [], blobs: {}, rascunho: {}, modo: 'msg',
  filtro: { q: '', st: 'minhas', dep: '', atd: '', etq: '' }, aba: 'conversas', desde: null, naoLidas: 0, minhasNovas: 0, primeira: true, carregando: false };
try { W.som = localStorage.getItem(WZ_SOM) !== '0'; } catch (e) { W.som = true; }

const wzAdmin = u => !!u && u.papel === 'admin';
const wzMenu = u => !!u && (u.papel === 'admin' || (u.papel === 'vendedor' && !!W.ativo));      // o banco confere de novo
const wzConv = id => W.conversas.find(c => c.id === id);
const wzCont = c => (c && W.contatos[c.contato_id]) || {};
const wzNomeCont = k => k.nome || k.empresa || k.nome_perfil || wzTel(k.telefone);
const wzTel = t => { const d = soDig(t || ''); return d.startsWith('55') && d.length >= 12 ? telFmt(d.slice(2)) : d ? '+' + d : ''; };
const wzDep = id => (W.deps || []).find(d => d.id === id) || {};
const wzEtq = id => (W.etqs || []).find(e => e.id === id);
const wzHora = iso => { if (!iso) return ''; const d = new Date(iso), h = new Date(); return d.toDateString() === h.toDateString() ? d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }) : d.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' }); };
const wzNomeP = id => id ? nomeVend(id) : '';
const wzEquipe = () => { const m = new Map(); state.usuarios.filter(x => x.ativo && (x.papel === 'admin' || x.papel === 'vendedor')).forEach(x => m.set(x.id, { id: x.id, nome: x.nome, papel: x.papel }));
  ((state.crm || {}).equipe || []).forEach(x => { if (!m.has(x.id)) m.set(x.id, x); }); return [...m.values()].sort((a, b) => a.nome.localeCompare(b.nome)); };
// janela de 24 horas: conta da última mensagem do cliente
const wzJanela = c => { if (!c || !c.ultima_entrada_em) return 0; return Math.max(0, new Date(c.ultima_entrada_em).getTime() + 864e5 - Date.now()); };
const wzJanelaTxt = ms => { const h = Math.floor(ms / 36e5), m = Math.floor(ms % 36e5 / 6e4); return h ? `${h}h ${String(m).padStart(2, '0')}min` : `${m} min`; };
const wzPodeAgir = (c, u) => wzAdmin(u) || c.responsavel_id === u.id;
const wzPodeResponder = (c, u) => wzAdmin(u) || !c.responsavel_id || c.responsavel_id === u.id;

/* ---------- leitura ---------- */
async function wzCarregarBase() {
  const u = eu(); if (!u || !['admin', 'vendedor'].includes(u.papel)) { W.pronto = false; return; }
  try {
    const [cfg, contas, deps, memb, etqs, resp, mods] = await Promise.all([SB.sel('wpp_config', 'select=*'), SB.sel('wpp_contas', 'select=*&order=criado_em.asc'), SB.sel('wpp_departamentos', 'select=*&order=ordem.asc'),
      SB.sel('wpp_departamento_membros', 'select=*'), SB.sel('wpp_etiquetas', 'select=*&order=nome.asc'), SB.sel('wpp_respostas_rapidas', 'select=*&ativo=eq.true&order=titulo.asc'),
      SB.sel('wpp_modelos', 'select=*&order=nome.asc')]);
    W.cfg = cfg[0] || null; W.ativo = !!(W.cfg && W.cfg.ativo); W.contas = contas; W.deps = deps; W.membros = memb; W.etqs = etqs; W.respostas = resp; W.modelos = mods; W.indisponivel = false;
    W.conta = contas.find(c => W.cfg && c.id === W.cfg.conta_id) || contas[0] || null;
    if (!W.cfg) { W.pronto = false; return; }           // vendedora com o módulo desligado: a tabela não devolve nada
    await wzCarregarConversas(); W.pronto = true;
  } catch (e) {
    if (e.rede) throw e;
    W.pronto = false; W.indisponivel = /PGRST205|42P01|does not exist|schema cache/i.test((e.code || '') + ' ' + e.message);
  }
}
async function wzCarregarConversas() {
  const [cv, ct, ce] = await Promise.all([selTudo('wpp_conversas', 'select=*&order=ultima_msg_em.desc,id.asc'), selTudo('wpp_contatos', 'select=*&order=id.asc'), selTudo('wpp_conversa_etiquetas', 'select=*&order=conversa_id.asc')]);
  W.conversas = cv; W.contatos = Object.fromEntries(ct.map(k => [k.id, k])); W.cetq = {};
  ce.forEach(x => (W.cetq[x.conversa_id] = W.cetq[x.conversa_id] || []).push(x.etiqueta_id));
  if (W.aberta && !wzConv(W.aberta)) { W.aberta = null; W.msgs = []; W.notas = []; W.painel = null; }
}
async function wzCarregarAberta() {
  const id = W.aberta; if (!id) return;
  const q = 'conversa_id=eq.' + id;
  const [m, md, n, p] = await Promise.all([selTudo('wpp_mensagens', 'select=*&' + q + '&order=criado_em.asc,id.asc'), SB.sel('wpp_midias', 'select=*&' + q), SB.sel('wpp_notas', 'select=*&' + q + '&order=criado_em.asc'), SB.rpc('wpp_painel', { p_conversa: id })]);
  if (W.aberta !== id) return;
  W.msgs = m; W.midias = Object.fromEntries(md.map(x => [x.id, x])); W.notas = n; W.painel = p;
}
// a pessoa abriu o WhatsApp: tudo de novo
async function wzEntrar() {
  if (W.carregando) return; W.carregando = true;
  try { await wzCarregarBase(); if (W.aberta) await wzCarregarAberta(); } catch (e) { toast(msgErro(e)); } finally { W.carregando = false; }
  if (ui.view === 'whatsapp') renderApp();
}

/* ---------- novidades: a cada poucos segundos (e na hora, pelo tempo real do Supabase) ---------- */
let wzT = null, wzVolta = 0, wzPres = 0;
function wzLigar() {
  clearInterval(wzT); W.primeira = true; W.desde = null;
  wzT = setInterval(() => { wzVolta++; if (document.hidden && wzVolta % 6) return; if (ui.view === 'whatsapp' || wzVolta % 4 === 0) wzOlhar(); }, 4000);
  wzTempoReal(); wzOlhar();
}
async function wzOlhar() {
  const u = eu(); if (!u || !['admin', 'vendedor'].includes(u.papel) || wzOlhar.rodando) return;
  wzOlhar.rodando = true;
  try {
    const r = await SB.rpc('wpp_novidades', { p_desde: W.desde || new Date(Date.now() - 60000).toISOString() });
    const eraAtivo = W.ativo; W.ativo = !!r.ativo;
    if (eraAtivo !== W.ativo && $('#app') && !$('#app').hidden) { if (W.ativo && !W.pronto) await wzCarregarBase(); renderApp(); }
    if (!r.agora) return;
    const novas = r.minhas_novas || 0, nl = r.nao_lidas || 0;
    if (!W.primeira && (novas > W.minhasNovas || nl > W.naoLidas)) wzAvisar(novas > W.minhasNovas ? 'Conversa nova no WhatsApp' : 'Mensagem nova no WhatsApp');
    const mudouSelo = novas !== W.minhasNovas || nl !== W.naoLidas, eram = W.minhasNovas;
    W.minhasNovas = novas; W.naoLidas = nl; W.desde = r.agora;
    const mudou = r.mudou || [];
    if (W.primeira) { W.primeira = false; if (!W.pronto && ui.view === 'whatsapp') await wzEntrar(); }
    else if (mudou.length && W.pronto) {
      const antes = new Map(W.conversas.map(c => [c.id, c.responsavel_id]));
      await wzCarregarConversas();
      const chegou = W.conversas.find(c => c.responsavel_id === u.id && antes.get(c.id) !== u.id && c.status !== 'resolvida');
      if (chegou && !(novas > eram)) wzAvisar('Conversa de WhatsApp passada para você: ' + wzNomeCont(wzCont(chegou)));
      if (W.aberta && mudou.includes(W.aberta)) await wzCarregarAberta();
      if (ui.view === 'whatsapp') wzAtualizar();
    }
    if (mudouSelo) wzSelo();
    if (ui.view === 'whatsapp' && W.aberta && ++wzPres % 4 === 0) wzPresenca();
  } catch (e) { /* sem conexão: tenta na próxima */ } finally { wzOlhar.rodando = false; }
}
function wzSelo() {
  const b = $('.side [data-view=whatsapp]'); if (!b) return;
  const n = W.minhasNovas + W.naoLidas; let s = $('.badge', b);
  if (!n) { if (s) s.remove(); return; }
  if (!s) { s = document.createElement('span'); s.className = 'badge'; b.appendChild(s); }
  s.textContent = n; s.setAttribute('aria-label', n + ' no WhatsApp');
}
// som curto (sem arquivo) e aviso na tela; o som pode ser desligado no topo da tela do WhatsApp
let wzAudio = null;
function wzAvisar(t) {
  toast('💬 ' + t);
  if (document.hidden) { const tt = document.title; document.title = '(●) ' + tt.replace(/^\(●\) /, ''); addEventListener('focus', () => { document.title = tt.replace(/^\(●\) /, ''); }, { once: true }); }
  if (!W.som) return;
  try {
    wzAudio = wzAudio || new (window.AudioContext || window.webkitAudioContext)();
    [[880, 0], [1320, .16]].forEach(([f, t0]) => { const o = wzAudio.createOscillator(), g = wzAudio.createGain(); o.frequency.value = f; o.type = 'sine';
      g.gain.setValueAtTime(.0001, wzAudio.currentTime + t0); g.gain.exponentialRampToValueAtTime(.25, wzAudio.currentTime + t0 + .02); g.gain.exponentialRampToValueAtTime(.0001, wzAudio.currentTime + t0 + .22);
      o.connect(g); g.connect(wzAudio.destination); o.start(wzAudio.currentTime + t0); o.stop(wzAudio.currentTime + t0 + .25); });
  } catch (e) { }
}
// tempo real do Supabase (Realtime): avisa na hora quando uma conversa que a pessoa pode ver muda. Se não ligar, a pergunta periódica cobre.
let wzWS = null, wzWSbat = null;
async function wzTempoReal() {
  try {
    if (wzWS) { wzWS.onclose = null; wzWS.close(); }
    clearInterval(wzWSbat);
    const host = String(CONFIG.url || '').replace(/^http/, 'ws').replace(/\/+$/, ''), tk = await SB.token();
    if (!tk || !/^wss:\/\//.test(host)) return;
    const ws = new WebSocket(host + '/realtime/v1/websocket?apikey=' + encodeURIComponent(CONFIG.chave) + '&vsn=1.0.0'); wzWS = ws; let ref = 1;
    const mandar = (topic, event, payload) => { if (ws.readyState === 1) ws.send(JSON.stringify({ topic, event, payload, ref: String(ref++), join_ref: '1' })); };
    ws.onopen = () => {
      mandar('realtime:wpp', 'phx_join', { config: { broadcast: { self: false }, presence: { key: '' }, postgres_changes: [{ event: '*', schema: 'public', table: 'wpp_conversas' }], private: false }, access_token: tk });
      wzWSbat = setInterval(async () => { mandar('phoenix', 'heartbeat', {}); const t = await SB.token(); if (t) mandar('realtime:wpp', 'access_token', { access_token: t }); }, 25000);
    };
    ws.onmessage = ev => { try { const m = JSON.parse(ev.data); if (m.event === 'postgres_changes') { clearTimeout(wzTempoReal.t); wzTempoReal.t = setTimeout(wzOlhar, 300); } } catch (e) { } };
    ws.onclose = () => { clearInterval(wzWSbat); if (sessao) setTimeout(wzTempoReal, 15000); };
  } catch (e) { }
}
function wzPresenca() {
  if (!W.aberta) return;
  SB.rpc('wpp_estou_vendo', { p_conversa: W.aberta }).then(r => { W.presenca = r || []; const x = $('#wzPres'); if (x) x.innerHTML = wzPresHtml(); }).catch(() => { });
}
const wzPresHtml = () => W.presenca.length ? `<p class="wz-pres" role="status">👀 <b>${W.presenca.map(esc).join(', ')}</b> também ${W.presenca.length > 1 ? 'estão' : 'está'} com esta conversa aberta agora.</p>` : '';
async function wzTrabalhar() {                    // pede à função do Supabase para mandar a fila agora (o relógio do banco também manda, a cada minuto)
  try { await SB.funcao('wpp-api', { acao: 'trabalhar' }); } catch (e) { }
  try { await wzCarregarConversas(); await wzCarregarAberta(); wzAtualizar(); } catch (e) { }
}

/* ---------- tela ---------- */
function vWhatsapp(u) {
  if (W.indisponivel) return `<h1>WhatsApp</h1><div class="panel"><p style="margin:0"><b>Falta um passo no banco.</b> Rode o arquivo <b>atualizacao-17.sql</b> no Supabase (SQL Editor, colar tudo, Run) para ligar o atendimento pelo WhatsApp.</p></div>`;
  if (!W.pronto) { if (!W.carregando) setTimeout(wzEntrar, 0); return `<h1>WhatsApp</h1><p class="sub">Carregando as conversas…</p>`; }
  const adm = wzAdmin(u), abas = [['conversas', 'Conversas'], ['kanban', 'Kanban'], ...(adm ? [['config', 'Configurações'], ['relatorio', 'Relatório']] : [])];
  if (!abas.find(a => a[0] === W.aba)) W.aba = 'conversas';
  setTimeout(wzDepois, 0);
  return `<div class="wz-topo"><h1>WhatsApp</h1>
    <span class="note">${W.conta ? esc(W.conta.numero_exibicao || W.conta.nome) + (W.conta.teste ? ' · número de teste' : '') : 'Nenhum número ligado ainda'}</span>
    ${W.ativo ? '' : chip(['Módulo desligado', 'warn'])}<span class="grow"></span>
    <button class="btn ghost sm" data-act="wz-som" aria-pressed="${W.som}">${W.som ? '🔔 Som ligado' : '🔕 Som desligado'}</button></div>
  ${!W.ativo ? `<div class="panel wz-aviso"><p style="margin:0"><b>O atendimento pelo WhatsApp está desligado.</b> As vendedoras não veem este menu e nada é enviado. ${adm ? 'Ligue em <button class="linkbtn" data-act="wz-aba" data-v="config">Configurações</button> quando o número estiver pronto.' : ''}</p></div>` : ''}
  <div class="ff-cats wz-abas" role="tablist">${abas.map(([k, t]) => `<button class="chip${W.aba === k ? ' on' : ''}" role="tab" aria-selected="${W.aba === k}" data-act="wz-aba" data-v="${k}">${t}</button>`).join('')}</div>
  ${W.aba === 'conversas' ? wzTelaConversas(u) : W.aba === 'kanban' ? wzKanban(u) : W.aba === 'config' ? wzConfig(u) : wzRelatorio(u)}`;
}
function wzFiltrar(u) {
  const f = W.filtro, q = f.q.trim().toLowerCase(), qd = soDig(f.q);
  return W.conversas.filter(c => {
    if (f.st === 'novas' && c.status !== 'nova') return false;
    if (f.st === 'minhas' && (c.responsavel_id !== u.id || c.status === 'resolvida')) return false;
    if (f.st === 'sem' && (c.responsavel_id || c.status === 'resolvida')) return false;
    if (['em_atendimento', 'aguardando_cliente', 'resolvida'].includes(f.st) && c.status !== f.st) return false;
    if (f.dep && c.departamento_id !== f.dep) return false;
    if (f.atd && c.responsavel_id !== f.atd) return false;
    if (f.etq && !(W.cetq[c.id] || []).includes(f.etq)) return false;
    if (q) { const k = wzCont(c); if (!([k.nome, k.nome_perfil, k.empresa, k.cidade, c.ultima_msg_texto].join(' ').toLowerCase().includes(q) || (qd.length >= 3 && soDig(k.telefone).includes(qd)))) return false; }
    return true;
  });
}
const wzConta = (u, st) => { const f = W.filtro.st; W.filtro.st = st; const n = wzFiltrar(u).length; W.filtro.st = f; return n; };
function wzTelaConversas(u) {
  const f = W.filtro, adm = wzAdmin(u);
  return `<div class="wz${W.aberta ? ' com-conversa' : ''}">
    <aside class="wz-col wz-lista-col" aria-label="Conversas">
      ${adm && W.ativo ? '<button class="btn sm wz-iniciar" data-act="wz-iniciar">＋ Iniciar conversa com modelo</button>' : ''}
      <input class="inp" type="search" id="wzBusca" placeholder="Buscar nome, telefone ou mensagem" value="${esc(f.q)}" aria-label="Buscar conversa">
      <div class="wz-filtros" role="group" aria-label="Filtrar">${WZ_FILTROS.map(([k, t]) => `<button class="chip${f.st === k ? ' on' : ''}" data-act="wz-filtro" data-v="${k}">${t} <span class="wz-n">${wzConta(u, k)}</span></button>`).join('')}</div>
      <div class="wz-sel">
        <select data-chg="wz-f" data-k="dep" aria-label="Departamento"><option value="">Todos os departamentos</option>${(W.deps || []).filter(d => d.ativo).map(d => `<option value="${esc(d.id)}" ${f.dep === d.id ? 'selected' : ''}>${esc(d.nome)}</option>`).join('')}</select>
        ${adm ? `<select data-chg="wz-f" data-k="atd" aria-label="Atendente"><option value="">Todos os atendentes</option>${wzEquipe().map(p => `<option value="${esc(p.id)}" ${f.atd === p.id ? 'selected' : ''}>${esc(p.nome)}</option>`).join('')}</select>` : ''}
        <select data-chg="wz-f" data-k="etq" aria-label="Etiqueta"><option value="">Todas as etiquetas</option>${(W.etqs || []).filter(e => e.ativo).map(e => `<option value="${esc(e.id)}" ${f.etq === e.id ? 'selected' : ''}>${esc(e.nome)}</option>`).join('')}</select></div>
      <div id="wzLista" class="wz-lista">${wzListaHtml(u)}</div>
    </aside>
    <section class="wz-col wz-chat-col" id="wzChat" aria-label="Conversa">${wzChatHtml(u)}</section>
    <aside class="wz-col wz-painel-col" id="wzPainel" aria-label="Cliente">${wzPainelHtml(u)}</aside>
  </div>`;
}
function wzListaHtml(u) {
  const l = wzFiltrar(u);
  if (!l.length) return `<p class="note wz-vazio">${W.conversas.length ? 'Nenhuma conversa neste filtro.' : 'Nenhuma conversa ainda. Quando um cliente mandar mensagem para o número da JCN, ela aparece aqui.'}</p>`;
  return l.slice(0, 300).map(c => { const k = wzCont(c), st = WZ_STATUS[c.status], atr = c.status === 'nova' && c.alerta_enviado_em;
    return `<button class="wz-item${c.id === W.aberta ? ' on' : ''}${c.nao_lidas ? ' nl' : ''}" data-act="wz-abrir" data-id="${esc(c.id)}">
      <span class="wz-l1"><b>${esc(wzNomeCont(k))}</b><time>${wzHora(c.ultima_msg_em)}</time></span>
      <span class="wz-l2"><span class="wz-ult">${c.ultima_msg_direcao === 'saida' ? '↪ ' : ''}${esc(c.ultima_msg_texto || '')}</span>${c.nao_lidas ? `<span class="badge" aria-label="${c.nao_lidas} não lidas">${c.nao_lidas}</span>` : ''}</span>
      <span class="wz-l3">${esc(wzTel(k.telefone))} · ${chip(st)}${atr ? ' ' + chip(['Esperando', 'bad']) : ''}</span>
      <span class="wz-l3">${esc(c.responsavel_id ? wzNomeP(c.responsavel_id) : 'Sem responsável')} · ${esc(wzDep(c.departamento_id).nome || '—')}${(W.cetq[c.id] || []).map(i => wzEtq(i)).filter(Boolean).map(e => ` <span class="wz-etq" style="--c:${esc(e.cor)}">${esc(e.nome)}</span>`).join('')}</span></button>`; }).join('');
}
function wzChatHtml(u) {
  const c = wzConv(W.aberta);
  if (!c) return `<div class="wz-sem"><p>Escolha uma conversa na lista.</p></div>`;
  const k = wzCont(c), jan = wzJanela(c), adm = wzAdmin(u), meu = c.responsavel_id === u.id, pode = wzPodeAgir(c, u), sug = W.painel && W.painel.sugestao_id;
  const sugere = sug && sug !== c.responsavel_id && (meu || adm) && c.status !== 'resolvida';
  return `<header class="wz-cab">
      <button class="linkbtn wz-voltar" data-act="wz-fechar">← Conversas</button>
      <div class="wz-quem"><b>${esc(wzNomeCont(k))}</b><span class="note">${esc(wzTel(k.telefone))}${k.nome_perfil && k.nome_perfil !== wzNomeCont(k) ? ' · no WhatsApp: ' + esc(k.nome_perfil) : ''}</span></div>
      <div class="wz-estado">${chip(WZ_STATUS[c.status])} <span class="note">${esc(c.responsavel_id ? wzNomeP(c.responsavel_id) : 'Sem responsável')} · ${esc(wzDep(c.departamento_id).nome || '—')}${c.assunto ? ' · ' + esc(c.assunto) : ''}</span></div>
      <div class="wz-acoes">
        ${!meu && (adm || !c.responsavel_id) ? '<button class="btn sm" data-act="wz-assumir">Assumir</button>' : ''}
        ${pode ? '<button class="btn ghost sm" data-act="wz-transferir">Transferir</button>' : ''}
        ${pode && c.status !== 'resolvida' && c.status !== 'aguardando_cliente' ? '<button class="btn ghost sm" data-act="wz-status" data-v="aguardando_cliente">Aguardando cliente</button>' : ''}
        ${pode && c.status !== 'resolvida' ? '<button class="btn ghost sm" data-act="wz-status" data-v="resolvida">Resolver</button>' : ''}
        ${pode && c.status === 'resolvida' ? '<button class="btn ghost sm" data-act="wz-status" data-v="em_atendimento">Reabrir</button>' : ''}
        ${pode ? `<select class="wz-etapa" data-chg="wz-etapa" aria-label="Etapa do kanban">${WZ_ETAPAS.map(([v, t]) => `<option value="${v}" ${c.etapa === v ? 'selected' : ''}>${t}</option>`).join('')}</select>` : ''}
      </div></header>
    <div id="wzPres">${wzPresHtml()}</div>
    ${sugere ? `<p class="wz-sug">💡 Este cliente já foi atendido por <b>${esc(W.painel.sugestao)}</b>. <button class="btn sm" data-act="wz-transferir" data-para="${esc(sug)}">Transferir para ${esc(W.painel.sugestao)}</button></p>` : ''}
    <p class="wz-janela ${jan ? 'ok' : 'bad'}">${jan ? `⏱ Janela de atendimento aberta: faltam <b>${wzJanelaTxt(jan)}</b>` : '⛔ Janela de 24 horas fechada: o cliente não manda mensagem há mais de 24 horas. Só é possível enviar um modelo aprovado pela Meta.'}</p>
    <div class="wz-corpo" id="wzCorpo" aria-live="polite">${wzLinhaTempo(u)}</div>
    <div id="wzCompor">${wzComporHtml(c, u)}</div>`;
}
function wzLinhaTempo(u) {
  const itens = [...W.msgs.map(m => ({ t: m.criado_em, m })), ...W.notas.map(n => ({ t: n.criado_em, n })), ...((W.painel || {}).transferencias || []).map(x => ({ t: x.em, x }))]
    .sort((a, b) => a.t < b.t ? -1 : a.t > b.t ? 1 : 0);
  if (!itens.length) return '<p class="note">Sem mensagens.</p>';
  let dia = '';
  return itens.map(it => {
    const d = new Date(it.t).toLocaleDateString('pt-BR'), sep = d !== dia ? `<div class="wz-dia"><span>${d}</span></div>` : ''; dia = d;
    if (it.n) return sep + `<div class="wz-nota"><b>📝 Nota interna · ${esc(wzNomeP(it.n.autor_id))}</b> <time>${wzHora(it.t)}</time><p>${esc(it.n.texto)}</p></div>`;
    if (it.x) return sep + `<div class="wz-sis">↪ ${esc(it.x.por || '')} transferiu ${it.x.para ? 'para <b>' + esc(it.x.para) + '</b>' : ''}${it.x.departamento ? ' (' + esc(it.x.departamento) + ')' : ''}${it.x.motivo ? ': ' + esc(it.x.motivo) : ''} · ${wzHora(it.t)}</div>`;
    const m = it.m, sai = m.direcao === 'saida', tk = WZ_TICK[m.status];
    return sep + `<div class="wz-msg ${sai ? 'sai' : 'entra'}${m.automatica ? ' auto' : ''}" data-id="${esc(m.id)}">
      ${sai ? `<span class="wz-autor">${m.automatica ? 'Resposta automática' : esc(wzNomeP(m.enviado_por))}</span>` : ''}
      ${m.midia_id ? wzMidiaHtml(m) : ''}${m.tipo === 'modelo' ? `<span class="wz-modelo">Modelo: ${esc(m.modelo_nome)}${(m.conteudo && m.conteudo.variaveis || []).length ? ' (' + m.conteudo.variaveis.map(esc).join(', ') + ')' : ''}</span>` : ''}
      ${m.tipo === 'interativo' && sai ? `<span class="wz-modelo">Opções: ${((m.conteudo || {}).lista || []).map(x => esc(x.title)).join(' · ')}</span>` : ''}
      ${m.tipo === 'reacao' ? `<span class="wz-reac">reagiu ${esc(m.texto || '')}</span>` : m.texto ? `<p>${esc(m.texto)}</p>` : ''}
      ${m.orcamento_id ? '<span class="wz-modelo">📄 PDF de orçamento</span>' : ''}
      <span class="wz-meta"><time>${wzHora(m.criado_em)}</time>${sai && tk ? ` <span class="wz-tick ${m.status}" title="${tk[1]}" aria-label="${tk[1]}">${tk[0]}</span>` : ''}</span>
      ${m.status === 'erro' ? `<span class="wz-erro">Não enviada: ${esc(m.erro_texto || 'erro')}${m.erro_codigo ? ' [' + esc(m.erro_codigo) + ']' : ''} ${wzPodeResponder(wzConv(m.conversa_id) || {}, u) ? `<button class="linkbtn" data-act="wz-reenviar" data-id="${esc(m.id)}">Tentar de novo</button>` : ''}</span>` : ''}
      ${m.status === 'enviando' && m.erro_texto ? `<span class="wz-erro leve">Nova tentativa em seguida: ${esc(m.erro_texto)}</span>` : ''}</div>`;
  }).join('');
}
function wzMidiaHtml(m) {
  const md = W.midias[m.midia_id];
  if (!md) return '';
  if (md.status === 'pendente') return '<span class="wz-arq">⏳ Baixando o arquivo…</span>';
  if (md.status === 'erro') return `<span class="wz-arq bad-t">Não foi possível baixar o arquivo${md.erro ? ': ' + esc(md.erro) : ''}.</span>`;
  return `<div class="wz-arq" data-midia="${esc(md.id)}" data-tipo="${esc(m.tipo)}"><button class="linkbtn" data-act="wz-arquivo" data-id="${esc(md.id)}">${m.tipo === 'documento' ? '📄 ' : m.tipo === 'audio' ? '🎤 ' : m.tipo === 'video' ? '🎬 ' : '📷 '}${esc(md.nome_arquivo || (m.tipo === 'documento' ? 'Documento' : m.tipo === 'audio' ? 'Áudio' : m.tipo === 'video' ? 'Vídeo' : 'Foto'))}</button></div>`;
}
function wzComporHtml(c, u) {
  if (!wzPodeResponder(c, u)) return `<p class="note wz-ro">Esta conversa está com ${esc(wzNomeP(c.responsavel_id))}.</p>`;
  const jan = wzJanela(c), r = W.rascunho[c.id] || '', nota = W.modo === 'nota';
  if (!W.ativo) return '<p class="note wz-ro">Módulo desligado: não é possível enviar.</p>';
  const apr = (W.modelos || []).filter(m => m.status === 'APPROVED');
  const mod = W.modeloSel && apr.find(m => m.id === W.modeloSel);
  const blocoModelo = `<div class="wz-modelos"><label class="field"><span>Modelo aprovado pela Meta</span><select data-chg="wz-modelo"><option value="">${apr.length ? 'Escolha o modelo' : 'Nenhum modelo aprovado: sincronize em Configurações'}</option>${apr.map(m => `<option value="${esc(m.id)}" ${mod && mod.id === m.id ? 'selected' : ''}>${esc(m.nome)} (${esc(m.idioma)})</option>`).join('')}</select></label>
      ${mod ? `<p class="note">${esc(((mod.componentes || []).find(x => x.type === 'BODY') || {}).text || '')}</p>${Array.from({ length: mod.variaveis }, (_, i) => `<label class="field"><span>Variável {{${i + 1}}}</span><input class="wz-var" data-i="${i}" value="${esc(i === 0 ? wzNomeCont(wzCont(c)) : i === 1 ? (eu() || {}).nome || '' : '')}"></label>`).join('')}
        <button class="btn" data-act="wz-enviar-modelo">Enviar modelo</button>` : ''}</div>`;
  if (!jan && !nota) return blocoModelo + `<div class="bar" style="margin:6px 0 0"><button class="linkbtn" data-act="wz-modo" data-v="nota">Escrever nota interna</button></div>`;
  return `<div class="wz-compor${nota ? ' nota' : ''}">
    <div class="wz-modo" role="group" aria-label="Tipo"><button class="chip${!nota ? ' on' : ''}" data-act="wz-modo" data-v="msg">Mensagem ao cliente</button><button class="chip${nota ? ' on' : ''}" data-act="wz-modo" data-v="nota">📝 Nota interna (só a equipe vê)</button></div>
    <textarea id="wzTexto" rows="3" maxlength="4000" placeholder="${nota ? 'Anotação para a equipe (o cliente não vê)' : 'Escreva a mensagem. Enter envia; Shift+Enter pula linha.'}" aria-label="${nota ? 'Nota interna' : 'Mensagem'}">${esc(r)}</textarea>
    <div class="bar wz-bar">${nota ? '' : `<button class="btn ghost sm" data-act="wz-respostas" aria-expanded="${!!W.verRespostas}">⚡ Respostas rápidas</button>
      <label class="btn ghost sm">📎 Anexar<input type="file" data-file="wz-anexo" accept="image/jpeg,image/png,audio/*,video/mp4,video/3gpp,application/pdf,.doc,.docx,.xls,.xlsx,.txt" hidden></label>
      <button class="btn ghost sm" data-act="wz-orc">📄 Orçamento</button>`}
      <span class="grow"></span><button class="btn" data-act="wz-enviar">${nota ? 'Salvar nota' : 'Enviar'}</button></div>
    ${W.verRespostas && !nota ? `<div class="wz-rr">${(W.respostas || []).length ? W.respostas.map(x => `<button class="wz-rr-i" data-act="wz-usar-resposta" data-id="${esc(x.id)}"><b>/${esc(x.atalho)}</b> ${esc(x.titulo)}<span class="note">${esc(wzVariaveis(x.texto, c))}</span></button>`).join('') : '<p class="note">Nenhuma resposta rápida. A administração cadastra em Configurações.</p>'}</div>` : ''}
    ${!nota ? `<details class="wz-mais"><summary>Enviar um modelo aprovado</summary>${blocoModelo}</details>` : ''}
  </div>`;
}
const wzSaud = () => { const h = new Date().getHours(); return h < 12 ? 'Bom dia' : h < 18 ? 'Boa tarde' : 'Boa noite'; };
function wzVariaveis(t, c) {
  const k = wzCont(c), nome = String(k.nome || k.nome_perfil || '').split(' ')[0], cap = s => s ? s.charAt(0).toUpperCase() + s.slice(1).toLowerCase() : '';
  return String(t || '').replace(/\{cliente\}/g, cap(nome) || 'cliente').replace(/\{atendente\}/g, cap(String((eu() || {}).nome || '').replace(/^ADMIN\s+/i, '').split(' ')[0])).replace(/\{empresa\}/g, 'JCN Gourmet').replace(/\{saudacao\}/g, wzSaud());
}
function wzPainelHtml(u) {
  const c = wzConv(W.aberta); if (!c) return '';
  const k = wzCont(c), p = W.painel || {}, pr = p.prospect, adm = wzAdmin(u), cand = p.candidatos || [];
  const minhasEtq = W.cetq[c.id] || [];
  const campo = (f, t, extra = '') => `<label class="field"><span>${t}</span><input data-wzc="${f}" value="${esc(k[f] || '')}" ${extra}></label>`;
  return `<h2>Cliente</h2>
    <div class="wz-cad">${campo('nome', 'Nome')}${campo('empresa', 'Empresa')}<div class="grid-uf">${campo('cidade', 'Cidade')}<label class="field"><span>UF</span><select data-wzc="uf"><option value=""></option>${UFS.map(x => `<option ${x === k.uf ? 'selected' : ''}>${x}</option>`).join('')}</select></label></div>${campo('email', 'E-mail', 'type="email"')}
      <button class="btn ghost sm" data-act="wz-salvar-contato">Salvar cadastro</button></div>
    <h3>Possível cliente</h3>
    ${pr ? `<div class="wz-pr"><b>${esc(pr.loja)}</b><span class="note">${esc(pr.cidade)}/${esc(pr.uf)} · ${esc(telFmt(pr.telefone))}${pr.comprador ? ' · ' + esc(pr.comprador) : ''}</span>${chipRes(pr.situacao)}
        <div class="bar">${prospectDe(pr.id) ? `<button class="linkbtn" data-act="abrir-prospect" data-id="${esc(pr.id)}">Ver ficha</button>` : ''}<button class="linkbtn" data-act="wz-desvincular">Desvincular</button></div></div>`
      : `${cand.length ? cand.map(x => `<p class="note">Telefone já cadastrado: <b>${esc(x.loja)}</b> (${esc(x.cidade)}/${esc(x.uf)}) <button class="linkbtn" data-act="wz-vincular" data-id="${esc(x.id)}">Vincular</button></p>`).join('')
        : '<p class="note">Este telefone não está nos Possíveis clientes.</p>'}
        <div class="bar"><button class="btn ghost sm" data-act="wz-cadastrar">Cadastrar como possível cliente</button><button class="btn ghost sm" data-act="wz-buscar-pr">Vincular a um cadastro</button></div>`}
    ${p.anterior ? `<p class="note">Responsável anterior: <b>${esc(p.anterior)}</b></p>` : ''}
    <h3>Etiquetas</h3><div class="wz-etqs">${(W.etqs || []).filter(e => e.ativo).map(e => `<label class="wz-etq-ck" style="--c:${esc(e.cor)}"><input type="checkbox" data-chg="wz-etiqueta" data-id="${esc(e.id)}" ${minhasEtq.includes(e.id) ? 'checked' : ''} ${wzPodeAgir(c, u) ? '' : 'disabled'}> ${esc(e.nome)}</label>`).join('') || '<span class="note">Nenhuma etiqueta.</span>'}</div>
    <h3>Orçamentos (${(p.orcamentos || []).length})</h3>
    ${(p.orcamentos || []).length ? `<ul class="wz-hist">${p.orcamentos.map(o => `<li><b>Nº ${esc(o.numero)}</b> · ${dataBR(diaDe(o.criado_em))} · ${o.total != null ? brl(o.total) : ''} ${chip((SIT_ORC[o.situacao] || [o.situacao, '']))}<span class="note">${esc(o.vendedor || '')}${o.wpp_enviado_em ? ` · enviado pelo WhatsApp em ${dtHora(o.wpp_enviado_em)} por ${esc(o.wpp_enviado_por || '')}` : ''}</span>
        ${orcDe(o.id) ? `<button class="linkbtn" data-act="wz-orc-enviar" data-id="${esc(o.id)}">Enviar PDF</button> <button class="linkbtn" data-act="oe-abrir" data-id="${esc(o.id)}">Abrir</button>` : ''}</li>`).join('')}</ul>` : '<p class="note">Nenhum orçamento.</p>'}
    <button class="btn ghost sm" data-act="wz-orc-novo">+ Novo orçamento com os dados do cliente</button>
    <h3>Ligações (${(p.ligacoes || []).length})</h3>
    ${(p.ligacoes || []).length ? `<ul class="wz-hist">${p.ligacoes.map(l => `<li>${dataBR(diaDe(l.feita_em))} · ${esc(l.vendedor || '')} ${chipRes(l.resultado)}<span class="note">${esc(l.tratativa)}</span></li>`).join('')}</ul>` : '<p class="note">Nenhuma ligação registrada.</p>'}`;
}
// depois de desenhar: rola a conversa para o fim e carrega as mídias (pela pasta privada, com o login)
function wzDepois() {
  const b = $('#wzCorpo'); if (b && !wzDepois.manter) b.scrollTop = b.scrollHeight;
  wzDepois.manter = false;
  $$('.wz-arq[data-midia]').forEach(el => wzMostrarMidia(el));
}
async function wzBlob(id) {
  if (W.blobs[id]) return W.blobs[id];
  const md = W.midias[id]; if (!md || !md.caminho) return null;
  const b = await SB.baixar('whatsapp', md.caminho); W.blobs[id] = { url: URL.createObjectURL(b), tipo: b.type || md.mime }; return W.blobs[id];
}
async function wzMostrarMidia(el) {
  const id = el.dataset.midia, t = el.dataset.tipo; if (el.dataset.ok || !['imagem', 'audio', 'video', 'figurinha'].includes(t)) return;
  el.dataset.ok = '1';
  try { const b = await wzBlob(id); if (!b) return;
    el.innerHTML = t === 'audio' ? `<audio controls preload="metadata" src="${b.url}"></audio>` : t === 'video' ? `<video controls preload="metadata" src="${b.url}"></video>`
      : `<button class="wz-img" data-act="wz-arquivo" data-id="${esc(id)}" aria-label="Abrir imagem"><img src="${b.url}" alt="Imagem recebida"></button>`;
  } catch (e) { el.dataset.ok = ''; }
}
// atualiza só as partes que mudaram (não apaga o que a pessoa está digitando)
function wzAtualizar() {
  if (ui.view !== 'whatsapp' || !W.pronto || !$('#app') || $('#app').hidden) return;
  const u = eu(); if (!u) return;
  if (W.aba === 'kanban') { const k = $('#wzKanban'); if (k) k.outerHTML = wzKanban(u); return; }
  if (W.aba !== 'conversas') return;
  const l = $('#wzLista'); if (l) l.innerHTML = wzListaHtml(u);
  $$('.wz-filtros .chip').forEach(b => { const n = $('.wz-n', b); if (n) n.textContent = wzConta(u, b.dataset.v); });
  const ch = $('#wzChat'), corpo = $('#wzCorpo');
  if (ch) {
    const perto = corpo ? corpo.scrollHeight - corpo.scrollTop - corpo.clientHeight < 80 : true, pos = corpo ? corpo.scrollTop : 0;
    const comp = $('#wzCompor'), foco = document.activeElement && comp && comp.contains(document.activeElement);
    const c = wzConv(W.aberta);
    if (foco && c) {            // a pessoa está escrevendo: troca só a conversa e o cabeçalho, deixa a caixa de texto
      const tmp = document.createElement('div'); tmp.innerHTML = wzChatHtml(u);
      ['.wz-cab', '#wzPres', '.wz-janela'].forEach(s => { const a = $(s, ch), b = $(s, tmp); if (a && b) a.replaceWith(b); });
      if (corpo) corpo.innerHTML = wzLinhaTempo(u);
    } else ch.innerHTML = wzChatHtml(u);
    const nc = $('#wzCorpo'); if (nc) nc.scrollTop = perto ? nc.scrollHeight : pos;
    $$('.wz-arq[data-midia]').forEach(el => wzMostrarMidia(el));
  }
  const p = $('#wzPainel'); if (p && !(document.activeElement && p.contains(document.activeElement) && document.activeElement.matches('input,select,textarea'))) p.innerHTML = wzPainelHtml(u);
}

/* ---------- kanban ---------- */
function wzKanban(u) {
  const vis = W.conversas.filter(c => !(c.status === 'resolvida' && ['novo', 'em_atendimento', 'aguardando_cliente'].includes(c.etapa)));
  return `<div class="wz-kanban" id="wzKanban">${WZ_ETAPAS.map(([e, t]) => { const l = vis.filter(c => c.etapa === e);
    return `<section class="wz-kcol" data-etapa="${e}" aria-label="${t}"><h3>${t} <span class="wz-n">${l.length}</span></h3>
      ${l.map(c => { const k = wzCont(c); return `<article class="wz-card" draggable="${wzPodeAgir(c, u)}" data-id="${esc(c.id)}" data-act="wz-abrir" tabindex="0">
        <b>${esc(wzNomeCont(k))}</b><span class="note">${esc(wzTel(k.telefone))}${k.cidade ? ' · ' + esc(k.cidade) + (k.uf ? '/' + esc(k.uf) : '') : ''}</span>
        <span class="note">${esc(c.responsavel_id ? wzNomeP(c.responsavel_id) : 'Sem responsável')} · ${wzHora(c.ultima_msg_em)}</span>
        ${c.nao_lidas ? `<span class="badge">${c.nao_lidas}</span>` : ''}${(W.cetq[c.id] || []).map(i => wzEtq(i)).filter(Boolean).map(x => `<span class="wz-etq" style="--c:${esc(x.cor)}">${esc(x.nome)}</span>`).join('')}</article>`; }).join('') || '<p class="note">—</p>'}</section>`; }).join('')}</div>
  <p class="note">Arraste o cartão para mudar a etapa; clique para abrir a conversa. "Fechado" marca o possível cliente como "Virou cliente" e "Perdido", como "Sem interesse".</p>`;
}

/* ---------- configurações (administração) ---------- */
function wzConfig(u) {
  if (!wzAdmin(u)) return '';
  const c = W.cfg, h = c.horario || {}, eq = wzEquipe(), tec = W.tec, url = String(CONFIG.url || '').replace(/\/+$/, '') + '/functions/v1/wpp-webhook';
  if (!tec && !W.tecPedido) { W.tecPedido = true; SB.rpc('wpp_status_tecnico').then(r => { W.tec = r; W.tecPedido = false; if (W.aba === 'config') renderApp(); }).catch(() => { W.tecPedido = false; }); }
  const sel = (k, t) => `<label class="field"><span>${t}</span><select id="wzc-${k}"><option value="">Ninguém</option>${eq.filter(p => p.papel === 'admin' || k === 'recepcao_perfil_id').map(p => `<option value="${esc(p.id)}" ${c[k] === p.id ? 'selected' : ''}>${esc(p.nome)}</option>`).join('')}</select></label>`;
  return `<div class="panel"><h2>Módulo ${c.ativo ? chip(['Ligado', 'ok']) : chip(['Desligado', 'warn'])}</h2>
    <p class="note">Desligado: as vendedoras não veem o menu, nada é enviado e as respostas automáticas param. O webhook continua guardando as mensagens que chegarem; o resto do sistema não é afetado.</p>
    <div class="bar"><button class="btn ${c.ativo ? 'danger' : 'ok'}" data-act="wz-ligar" data-v="${c.ativo ? '0' : '1'}" ${c.ativo ? 'data-confirm="Confirmar: desligar o WhatsApp"' : ''}>${c.ativo ? 'Desligar o módulo' : 'Ligar o módulo'}</button>
      <label class="check"><input type="checkbox" id="wzc-auto" ${c.auto_resposta ? 'checked' : ''}> Respostas automáticas (boas-vindas, opções e horário)</label></div></div>
  <div class="panel"><h2>Número e conexão com a Meta</h2>
    <p class="note">Número ligado: <b>${W.conta ? esc(W.conta.numero_exibicao || '—') : 'nenhum ainda'}</b>${W.conta ? ` · ${W.conta.teste ? 'número de teste' : 'número oficial'} · ID ${esc(W.conta.phone_number_id || '')}` : ''}</p>
    ${W.conta ? `<label class="check"><input type="checkbox" id="wzc-teste" ${W.conta.teste ? 'checked' : ''}> É o número de teste da Meta</label>` : ''}
    <p class="note">Endereço do webhook (copie para a Meta): <code>${esc(url)}</code> <button class="btn ghost sm" data-act="tg-copiar" data-t="${esc(url)}">Copiar</button></p>
    <div class="bar"><button class="btn ghost sm" data-act="wz-testar">Testar conexão com a Meta</button><button class="btn ghost sm" data-act="wz-sinc">Sincronizar modelos</button><button class="btn ghost sm" data-act="wz-reprocessar">Reprocessar avisos com erro</button><button class="btn ghost sm" data-act="wz-assinar">Ligar os avisos da conta ao webhook</button></div>
    <div class="bar"><input class="inp" style="width:9rem" id="wzPin" inputmode="numeric" maxlength="6" placeholder="PIN (6 números)" aria-label="PIN de 6 números"><button class="btn ghost sm" data-act="wz-registrar">Registrar o número na Cloud API</button>
      <span class="note">Só na ativação de um número novo (o fixo). O PIN vira a verificação em duas etapas do número.</span></div>
    ${tec ? `<ul class="wz-tec"><li>Relógio do banco (novas tentativas e alertas): ${tec.cron ? 'ligado' : '<b class="bad-t">desligado</b>'}</li><li>Último aviso recebido da Meta: ${tec.ultimo_evento ? dtHora(tec.ultimo_evento) : 'nenhum ainda'}</li>
      <li>Avisos pendentes: ${tec.eventos_pendentes}${tec.ultimo_erro_evento ? ` · último erro: ${esc(tec.ultimo_erro_evento)}` : ''}</li><li>Na fila de envio: ${tec.fila_envio} · mídias para baixar: ${tec.midias_pendentes}</li>
      ${tec.ultimo_erro_envio ? `<li>Último erro de envio: ${esc(tec.ultimo_erro_envio)}</li>` : ''}<li>Modelos aprovados: ${tec.modelos}${tec.modelos_em ? ' (sincronizados em ' + dtHora(tec.modelos_em) + ')' : ''}</li></ul>` : ''}
  </div>
  <div class="panel"><h2>Recepção e alerta</h2>
    <div class="grid3">${sel('recepcao_perfil_id', 'Quem recebe as conversas novas')}${sel('alerta_perfil_id', 'Quem é avisada se ninguém assumir')}
      <label class="field"><span>Avisar depois de (minutos)</span><input id="wzc-min" type="number" min="1" max="1440" value="${esc(c.alerta_minutos)}"></label></div>
    <h3>Horário comercial</h3><div class="wz-horas">${WZ_DIAS.map(([d, t]) => { const f = h[d]; return `<label class="check"><input type="checkbox" class="wzh-on" data-d="${d}" ${f ? 'checked' : ''}> ${t}</label>
      <input type="time" class="wzh-ini" data-d="${d}" value="${esc(f ? f[0] : '08:00')}" aria-label="${t}: abre"><input type="time" class="wzh-fim" data-d="${d}" value="${esc(f ? f[1] : '18:00')}" aria-label="${t}: fecha">`; }).join('')}</div>
    <h3>Mensagens automáticas</h3>
    <label class="field"><span>Boas-vindas (primeira mensagem)</span><textarea id="wzc-boas" rows="6">${esc(c.msg_boas_vindas)}</textarea></label>
    <label class="field"><span>Fora do horário (vai logo depois das boas-vindas, antes das opções)</span><textarea id="wzc-fora" rows="3">${esc(c.msg_fora_horario)}</textarea></label>
    <label class="field"><span>Texto acima das opções rápidas</span><input id="wzc-menu" maxlength="1000" value="${esc(c.msg_menu)}"></label>
    <h3>Opções rápidas</h3><p class="note">O cliente recebe as opções numa lista do WhatsApp. Ao escolher, recebe a resposta da opção (ou uma segunda lista, se a opção tiver segundo nível), e a conversa ganha a etiqueta e passa para o departamento indicados. No segundo nível, a conversa vai para a pessoa da sub-opção escolhida. Saudação e opções não se repetem se a pessoa já escolheu ou se alguém já assumiu a conversa.</p>
    <div id="wzOps">${wzOpsHtml(W.opsEd || c.opcoes || [])}</div>
    <div class="bar"><button class="btn" data-act="wz-salvar-config">Salvar</button></div></div>
  <div class="panel"><h2>Departamentos</h2><p class="note">A vendedora vê as conversas atribuídas a ela e as liberadas para o departamento dela (sem responsável). Administradores veem tudo.</p>
    <div class="tbl-wrap"><table class="tbl"><thead><tr><th>Pessoa</th>${W.deps.map(d => `<th>${esc(d.nome)}</th>`).join('')}</tr></thead><tbody>
      ${eq.map(p => `<tr><td><b>${esc(p.nome)}</b><div class="note">${esc(PAPEIS[p.papel] || '')}</div></td>${W.deps.map(d => `<td><input type="checkbox" class="wz-memb" data-dep="${esc(d.id)}" data-p="${esc(p.id)}" ${W.membros.some(m => m.departamento_id === d.id && m.perfil_id === p.id) ? 'checked' : ''} aria-label="${esc(p.nome)} em ${esc(d.nome)}"></td>`).join('')}</tr>`).join('')}</tbody></table></div>
    <div class="bar"><button class="btn sm" data-act="wz-salvar-membros">Salvar departamentos</button></div></div>
  <div class="panel"><h2>Respostas rápidas</h2><p class="note">Variáveis: <code>{cliente}</code> primeiro nome do cliente, <code>{atendente}</code> seu nome, <code>{empresa}</code> JCN Gourmet, <code>{saudacao}</code> bom dia/boa tarde/boa noite.</p>
    ${W.respostas.map(r => `<div class="wz-rr-ed" data-id="${esc(r.id)}"><input class="inp" data-rr="atalho" value="${esc(r.atalho)}" aria-label="Atalho"><input class="inp" data-rr="titulo" value="${esc(r.titulo)}" aria-label="Título"><textarea class="inp" data-rr="texto" rows="2" aria-label="Texto">${esc(r.texto)}</textarea>
      <button class="btn ghost sm" data-act="wz-rr-salvar" data-id="${esc(r.id)}">Salvar</button><button class="btn danger sm" data-act="wz-rr-apagar" data-id="${esc(r.id)}" data-confirm="Confirmar">Remover</button></div>`).join('')}
    <div class="wz-rr-ed" data-id=""><input class="inp" data-rr="atalho" placeholder="atalho (ex.: frete)" aria-label="Atalho novo"><input class="inp" data-rr="titulo" placeholder="Título" aria-label="Título novo"><textarea class="inp" data-rr="texto" rows="2" placeholder="Texto" aria-label="Texto novo"></textarea><button class="btn sm" data-act="wz-rr-salvar" data-id="">Adicionar</button></div></div>
  <div class="panel"><h2>Etiquetas</h2>
    ${W.etqs.map(e => `<div class="wz-etq-ed" data-id="${esc(e.id)}"><input class="inp" data-et="nome" value="${esc(e.nome)}" aria-label="Nome"><input type="color" data-et="cor" value="${esc(e.cor)}" aria-label="Cor"><label class="check"><input type="checkbox" data-et="ativo" ${e.ativo ? 'checked' : ''}> Ativa</label><button class="btn ghost sm" data-act="wz-et-salvar" data-id="${esc(e.id)}">Salvar</button></div>`).join('')}
    <div class="wz-etq-ed" data-id=""><input class="inp" data-et="nome" placeholder="Nova etiqueta" aria-label="Nova etiqueta"><input type="color" data-et="cor" value="#233B72" aria-label="Cor"><button class="btn sm" data-act="wz-et-salvar" data-id="">Adicionar</button></div></div>
  <div class="panel"><h2>Modelos aprovados (${W.modelos.filter(m => m.status === 'APPROVED').length})</h2><p class="note">Os modelos são criados e aprovados no Gerenciador do WhatsApp da Meta. Aqui só aparecem depois de "Sincronizar modelos".</p>
    ${W.modelos.length ? `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Nome</th><th>Idioma</th><th>Categoria</th><th>Situação</th><th>Texto</th></tr></thead><tbody>${W.modelos.map(m => `<tr><td><b>${esc(m.nome)}</b></td><td>${esc(m.idioma)}</td><td>${esc(m.categoria || '')}</td><td>${chip([m.status === 'APPROVED' ? 'Aprovado' : m.status, m.status === 'APPROVED' ? 'ok' : m.status === 'REJECTED' ? 'bad' : 'warn'])}</td><td class="note">${esc(((m.componentes || []).find(x => x.type === 'BODY') || {}).text || '')}</td></tr>`).join('')}</tbody></table></div>` : '<p class="note">Nenhum modelo sincronizado.</p>'}</div>`;
}
function wzRelatorio(u) {
  if (!wzAdmin(u)) return '';
  const f = W.relF || (W.relF = { de: somaDias(hojeISO(), -6), ate: hojeISO() }), r = W.rel;
  if (!r && !W.relPedido) { W.relPedido = true; SB.rpc('wpp_relatorio', { p_de: f.de, p_ate: f.ate }).then(x => { W.rel = x; W.relPedido = false; if (W.aba === 'relatorio') renderApp(); }).catch(e => { W.relPedido = false; toast(msgErro(e)); }); }
  const n = (t, v) => `<div class="wz-num"><b>${v == null ? '—' : esc(v)}</b><span>${t}</span></div>`;
  return `<div class="panel"><div class="bar"><label class="field"><span>De</span><input type="date" id="wzrDe" value="${esc(f.de)}"></label><label class="field"><span>Até</span><input type="date" id="wzrAte" value="${esc(f.ate)}"></label><button class="btn sm" data-act="wz-rel">Atualizar</button></div></div>
  ${r ? `<div class="wz-nums">${n('Conversas abertas', r.conversas_abertas)}${n('Mensagens recebidas', r.recebidas)}${n('Mensagens enviadas', r.enviadas)}${n('Erros de envio', r.erros)}${n('Orçamentos pelo WhatsApp', r.orcamentos)}${n('Minutos até assumir (média)', r.minutos_para_assumir)}${n('Alertas sem assumir', r.alertas)}</div>
    <div class="panel"><h2>Por atendente</h2>${r.por_atendente.length ? `<table class="tbl"><thead><tr><th>Atendente</th><th class="num">Mensagens</th><th class="num">Conversas</th></tr></thead><tbody>${r.por_atendente.map(x => `<tr><td>${esc(x.nome || '—')}</td><td class="num">${x.enviadas}</td><td class="num">${x.conversas}</td></tr>`).join('')}</tbody></table>` : '<p class="note">Nada no período.</p>'}</div>
    <div class="panel"><h2>Kanban hoje</h2><p>${WZ_ETAPAS.map(([k, t]) => `${t}: <b>${(r.por_etapa || {})[k] || 0}</b>`).join(' · ')}</p>
      <p class="note">Avisos do webhook pendentes: ${r.eventos_pendentes}${r.eventos_com_erro ? ` (${r.eventos_com_erro} com erro)` : ''}</p></div>` : '<p class="note">Carregando…</p>'}`;
}

/* ---------- opções rápidas da primeira mensagem (Configurações) ---------- */
function wzOpsHtml(ops) {
  const deps = (W.deps || []).filter(d => d.ativo);
  return `<datalist id="wzEtqLista">${(W.etqs || []).filter(e => e.ativo).map(e => `<option value="${esc(e.nome)}">`).join('')}</datalist>
    ${ops.map((o, i) => `<fieldset class="wz-op" data-id="${esc(o.id || '')}"><legend>Opção ${i + 1}</legend>
      <div class="wz-op-g"><label class="field"><span>Título na lista (até 24 letras)</span><input class="wzo-titulo" maxlength="24" value="${esc(o.titulo || '')}"></label>
        <label class="field"><span>Descrição (até 72 letras)</span><input class="wzo-desc" maxlength="72" value="${esc(o.descricao || '')}"></label></div>
      <label class="field"><span>Resposta automática ao escolher${(o.subopcoes || []).length ? ' (não usada: esta opção tem segundo nível)' : ''}</span><textarea class="wzo-resp" rows="4" maxlength="2000">${esc(o.resposta || '')}</textarea></label>
      <div class="wz-op-g"><label class="field"><span>Departamento</span><select class="wzo-dep"><option value="">Não muda</option>${deps.map(d => `<option value="${esc(d.chave)}" ${o.departamento === d.chave ? 'selected' : ''}>${esc(d.nome)}</option>`).join('')}</select></label>
        <label class="field"><span>Etiqueta</span><input class="wzo-etq" maxlength="40" list="wzEtqLista" value="${esc(o.etiqueta || '')}" placeholder="Sem etiqueta"></label></div>
      ${wzSubsHtml(o.subopcoes || [], o.sub_texto || '', i)}
      <div class="bar"><button class="btn ghost sm" data-act="wz-op-mover" data-i="${i}" ${i ? '' : 'disabled'}>↑ Subir</button><button class="btn danger sm" data-act="wz-op-tirar" data-i="${i}">Remover opção</button></div></fieldset>`).join('')}
    ${ops.length < 10 ? '<button class="btn ghost sm" data-act="wz-op-add">＋ Adicionar opção</button>' : ''}`;
}
// segundo nível: com sub-opções, o cliente recebe uma segunda lista e a conversa vai para a pessoa da sub-opção escolhida
function wzSubsHtml(subs, texto, i) {
  const eq = wzEquipe();
  return `<div class="wz-subs"><h4>Segundo nível${subs.length ? ` (${subs.length})` : ''}</h4>
    <p class="note">Com sub-opções, em vez da resposta acima o cliente recebe uma segunda lista. Ao escolher, recebe a resposta da sub-opção e a conversa é atribuída à pessoa indicada. Sem sub-opções, vale a resposta acima.</p>
    ${subs.length ? `<label class="field"><span>Texto da segunda lista</span><input class="wzs-texto" maxlength="1000" value="${esc(texto)}"></label>` : ''}
    ${subs.map((x, j) => `<fieldset class="wz-sub" data-id="${esc(x.id || '')}"><legend>Sub-opção ${j + 1}</legend>
      <div class="wz-op-g"><label class="field"><span>Título na lista (até 24 letras)</span><input class="wzs-titulo" maxlength="24" value="${esc(x.titulo || '')}"></label>
        <label class="field"><span>Descrição (até 72 letras)</span><input class="wzs-desc" maxlength="72" value="${esc(x.descricao || '')}"></label></div>
      <label class="field"><span>Resposta automática ao escolher</span><textarea class="wzs-resp" rows="3" maxlength="2000">${esc(x.resposta || '')}</textarea></label>
      <label class="field"><span>Quem recebe a conversa</span><select class="wzs-quem"><option value="">Continua com quem recebe as conversas novas</option>${eq.map(p => `<option value="${esc(p.id)}" ${x.responsavel === p.id ? 'selected' : ''}>${esc(p.nome)}</option>`).join('')}</select></label>
      <div class="bar"><button class="btn ghost sm" data-act="wz-sub-mover" data-i="${i}" data-j="${j}" ${j ? '' : 'disabled'}>↑ Subir</button><button class="btn danger sm" data-act="wz-sub-tirar" data-i="${i}" data-j="${j}">Remover sub-opção</button></div></fieldset>`).join('')}
    ${subs.length < 10 ? `<button class="btn ghost sm" data-act="wz-sub-add" data-i="${i}">＋ Adicionar sub-opção</button>` : ''}</div>`;
}
const wzLerOps = () => $$('#wzOps > .wz-op').map(f => ({ id: f.dataset.id, titulo: f.querySelector('.wzo-titulo').value.trim(), descricao: f.querySelector('.wzo-desc').value.trim(),
  resposta: f.querySelector('.wzo-resp').value, departamento: f.querySelector('.wzo-dep').value, etiqueta: f.querySelector('.wzo-etq').value.trim(),
  sub_texto: (f.querySelector('.wzs-texto') || {}).value || '',
  subopcoes: [...f.querySelectorAll('.wz-sub')].map(g => ({ id: g.dataset.id, titulo: g.querySelector('.wzs-titulo').value.trim(), descricao: g.querySelector('.wzs-desc').value.trim(),
    resposta: g.querySelector('.wzs-resp').value, responsavel: g.querySelector('.wzs-quem').value })) }));
const wzOpsRedesenhar = ops => { W.opsEd = ops; $('#wzOps').innerHTML = wzOpsHtml(ops); };

/* ---------- gavetas: transferir, orçamento, vincular cadastro ---------- */
function wzDrawer(dr, u) {
  if (dr.tipo === 'wz-iniciar') {
    const apr = (W.modelos || []).filter(m => m.status === 'APPROVED'), mod = apr.find(m => m.id === dr.modelo);
    return `<h2 class="dt">Iniciar conversa com modelo</h2><p>Manda um modelo aprovado pela Meta para o número informado e abre a conversa com você. Use para o primeiro contato ou quando o cliente não escreve há mais de 24 horas. Com o número de teste da Meta, o celular precisa estar na lista de destinatários de teste.</p>
    <div class="rows"><label class="field"><span>WhatsApp do cliente (com DDD) *</span><input id="wzInTel" inputmode="tel" placeholder="17 99999-9999" value="${esc(dr.tel || '')}"></label>
      <label class="field"><span>Modelo aprovado *</span><select id="wzInMod" data-chg="wz-in-modelo"><option value="">${apr.length ? 'Escolha o modelo' : 'Nenhum modelo aprovado: sincronize em Configurações'}</option>${apr.map(m => `<option value="${esc(m.id)}" ${mod && mod.id === m.id ? 'selected' : ''}>${esc(m.nome)} (${esc(m.idioma)})</option>`).join('')}</select></label>
      ${mod ? `<p class="note">${esc(((mod.componentes || []).find(x => x.type === 'BODY') || {}).text || '')}</p>${Array.from({ length: mod.variaveis }, (_, i) => `<label class="field"><span>Variável {{${i + 1}}} *</span><input class="wz-in-var" data-i="${i}" value="${esc((dr.vars || [])[i] || '')}"></label>`).join('')}` : ''}</div>
    <p class="err" role="alert" id="wzInErro" hidden></p>
    <div class="foot"><button class="btn" data-act="wz-iniciar-ok">Enviar modelo e abrir conversa</button><button class="btn ghost" data-act="fechar">Cancelar</button></div>`;
  }
  const c = wzConv(W.aberta); if (!c) return '';
  const k = wzCont(c);
  if (dr.tipo === 'wz-transferir') {
    const eq = wzEquipe().filter(p => p.id !== c.responsavel_id);
    return `<h2 class="dt">Transferir conversa</h2><p>${esc(wzNomeCont(k))} · ${esc(wzTel(k.telefone))}. A pessoa passa a ver e responder pelo login dela, com todo o histórico. O cliente continua no mesmo número.</p>
    <div class="rows"><label class="field"><span>Para quem</span><select id="wzTrPara"><option value="">Só para o departamento (sem responsável)</option>${eq.map(p => `<option value="${esc(p.id)}" ${dr.para === p.id ? 'selected' : ''}>${esc(p.nome)}${p.papel === 'admin' ? ' (administração)' : ''}</option>`).join('')}</select></label>
      <label class="field"><span>Departamento</span><select id="wzTrDep"><option value="">Automático (o da pessoa)</option>${W.deps.filter(d => d.ativo).map(d => `<option value="${esc(d.id)}">${esc(d.nome)}</option>`).join('')}</select></label>
      <label class="field"><span>Motivo / recado para quem recebe (opcional)</span><textarea id="wzTrMot" rows="3" maxlength="500"></textarea></label>
      ${wzJanela(c) && W.ativo ? `<label class="check"><input type="checkbox" id="wzTrAvisar" checked> Avisar o cliente pelo WhatsApp que outra pessoa vai continuar o atendimento</label>` : ''}</div>
    <p class="err" role="alert" id="wzTrErro" hidden></p>
    <div class="foot"><button class="btn" data-act="wz-transferir-ok">Transferir</button><button class="btn ghost" data-act="fechar">Cancelar</button></div>`;
  }
  if (dr.tipo === 'wz-orc') {
    const pid = k.prospect_id, forms = [soDig(k.telefone).slice(2), soDig(k.telefone).slice(2).replace(/^(\d\d)9/, '$1')];
    const l = orcs().filter(o => (pid && o.prospect_id === pid) || o.wpp_conversa_id === c.id || forms.includes(soDig(o.cliente_telefone || ''))).filter(o => podeOrc(o, u) || wzAdmin(u));
    return `<h2 class="dt">Orçamento pelo WhatsApp</h2><p>Envie o PDF de um orçamento deste cliente, ou monte um novo com os dados dele já preenchidos.</p>
    ${l.length ? `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Nº</th><th>Data</th><th class="num">Total</th><th>Situação</th><th></th></tr></thead><tbody>${l.map(o => `<tr><td><b>${esc(o.numero)}</b></td><td>${dataBR(diaDe(o.criado_em))}</td><td class="num">${brl(totalOrc(o))}</td><td>${chipOrc(o.situacao)}${o.wpp_enviado_em ? `<div class="note">enviado ${dtHora(o.wpp_enviado_em)}</div>` : ''}</td>
      <td><button class="btn sm" data-act="wz-orc-enviar" data-id="${esc(o.id)}">Enviar PDF</button></td></tr>`).join('')}</tbody></table></div>` : '<p class="note">Nenhum orçamento seu para este cliente ainda.</p>'}
    <div class="foot"><button class="btn" data-act="wz-orc-novo">Novo orçamento</button><button class="btn ghost" data-act="fechar">Fechar</button></div>`;
  }
  if (dr.tipo === 'wz-cadastrar') {
    return `<h2 class="dt">Cadastrar como possível cliente</h2><p>Telefone: <b>${esc(wzTel(k.telefone))}</b>. Se o telefone já estiver cadastrado, a conversa é ligada ao cadastro existente (sem duplicar).</p>
    <div class="rows"><label class="field"><span>Loja / cliente *</span><input id="wzPrLoja" value="${esc(k.empresa || k.nome || k.nome_perfil || '')}"></label><label class="field"><span>Comprador</span><input id="wzPrComp" value="${esc(k.nome || k.nome_perfil || '')}"></label>
      <div class="grid-uf"><label class="field"><span>Cidade *</span><input id="wzPrCid" value="${esc(k.cidade || '')}"></label><label class="field"><span>UF *</span><select id="wzPrUf">${UFS.map(x => `<option ${x === (k.uf || 'SP') ? 'selected' : ''}>${x}</option>`).join('')}</select></label></div>
      <label class="field"><span>E-mail</span><input id="wzPrEmail" type="email" value="${esc(k.email || '')}"></label></div>
    <div class="foot"><button class="btn" data-act="wz-cadastrar-ok">Cadastrar</button><button class="btn ghost" data-act="fechar">Cancelar</button></div>`;
  }
  if (dr.tipo === 'wz-buscar-pr') {
    const q = (dr.q || '').trim().toLowerCase(), l = q.length >= 2 ? crm().prospects.filter(p => [p.loja, p.cidade, p.comprador, p.telefone].join(' ').toLowerCase().includes(q)).slice(0, 30) : [];
    return `<h2 class="dt">Vincular a um possível cliente</h2><input class="inp" id="wzPrBusca" type="search" placeholder="Nome da loja, cidade ou telefone" value="${esc(dr.q || '')}" aria-label="Buscar possível cliente">
    <ul class="wz-hist" id="wzPrRes">${l.map(p => `<li><b>${esc(p.loja)}</b> · ${esc(p.cidade)}/${esc(p.uf)} · ${esc(telFmt(p.telefone))} <button class="linkbtn" data-act="wz-vincular" data-id="${esc(p.id)}">Vincular</button></li>`).join('') || (q.length >= 2 ? '<li class="note">Nada encontrado.</li>' : '')}</ul>
    <div class="foot"><button class="btn ghost" data-act="fechar">Fechar</button></div>`;
  }
  return '';
}

/* ---------- ações ---------- */
async function wzRpc(fn, args, ok) {
  try { const r = await SB.rpc(fn, args); if (ok) toast(ok); await wzCarregarConversas(); await wzCarregarAberta(); wzAtualizar(); return r; }
  catch (e) { toast(msgErro(e)); return undefined; }
}
async function wzEnviar(p) {
  const c = wzConv(W.aberta); if (!c) return false;
  try { await SB.rpc('wpp_preparar_envio', { p_conversa: c.id, p }); }
  catch (e) { toast(msgErro(e)); return false; }
  await wzCarregarAberta(); await wzCarregarConversas(); wzAtualizar(); wzTrabalhar();
  return true;
}
async function wzSubirEEnviar(blob, nome, mime, extra = {}) {
  const c = wzConv(W.aberta); if (!c) return false;
  if (blob.size > 50 * 1048576) { toast('O arquivo passa de 50 MB.'); return false; }
  const cam = `${c.id}/saida/${Date.now().toString(36)}-${nomeSeguro(nome)}`;
  try { await SB.enviar('whatsapp', cam, blob, mime); } catch (e) { toast(msgErro(e)); return false; }
  const tipo = /^image\/(jpeg|png)$/.test(mime) ? 'imagem' : /^audio\//.test(mime) ? 'audio' : /^video\/(mp4|3gpp)$/.test(mime) ? 'video' : 'documento';
  return wzEnviar({ tipo, caminho: cam, nome_arquivo: nome, mime, tamanho: blob.size, ...extra });
}
Object.assign(acts, {
  'wz-aba': e => { W.aba = e.dataset.v; if (W.aba === 'relatorio') W.rel = null; if (W.aba === 'config') W.tec = null; renderApp(); },
  'wz-som': () => { W.som = !W.som; try { localStorage.setItem(WZ_SOM, W.som ? '1' : '0'); } catch (e) { } if (W.som) wzAvisar('Som ligado'); renderApp(); },
  'wz-filtro': e => { W.filtro.st = e.dataset.v; wzAtualizar(); $$('.wz-filtros .chip').forEach(b => b.classList.toggle('on', b.dataset.v === W.filtro.st)); },
  'wz-abrir': async e => {
    const id = e.dataset.id; if (W.aberta && W.aberta !== id) SB.rpc('wpp_sai_da_conversa', { p_conversa: W.aberta }).catch(() => { });
    W.aberta = id; W.msgs = []; W.notas = []; W.painel = null; W.presenca = []; W.verRespostas = false; W.modeloSel = null; W.modo = 'msg';
    if (W.aba !== 'conversas') W.aba = 'conversas';
    renderApp();
    try { await wzCarregarAberta(); } catch (err) { toast(msgErro(err)); }
    renderApp(); wzPresenca();
    const c = wzConv(id), u = eu(); if (c && c.nao_lidas && (c.responsavel_id === u.id || !c.responsavel_id)) { SB.rpc('wpp_marcar_lida', { p_conversa: id }).then(() => { c.nao_lidas = 0; wzAtualizar(); wzOlhar(); }).catch(() => { }); }
  },
  'wz-fechar': () => { if (W.aberta) SB.rpc('wpp_sai_da_conversa', { p_conversa: W.aberta }).catch(() => { }); W.aberta = null; renderApp(); },
  'wz-assumir': () => wzRpc('wpp_assumir', { p_conversa: W.aberta }, 'Conversa assumida.'),
  'wz-status': e => wzRpc('wpp_mudar_status', { p_conversa: W.aberta, p_status: e.dataset.v }, { resolvida: 'Conversa resolvida.', em_atendimento: 'Conversa reaberta.', aguardando_cliente: 'Aguardando o cliente.' }[e.dataset.v]),
  'wz-transferir': e => { ui.drawer = { tipo: 'wz-transferir', para: e.dataset.para || '' }; renderDrawer(); },
  'wz-iniciar': () => { ui.drawer = { tipo: 'wz-iniciar', tel: '', modelo: '', vars: [] }; renderDrawer(); const i = $('#wzInTel'); if (i) i.focus(); },
  'wz-iniciar-ok': async e => {
    const erro = t => { const x = $('#wzInErro'); x.textContent = t; x.hidden = false; };
    const tel = $('#wzInTel').value.trim(), m = (W.modelos || []).find(x => x.id === $('#wzInMod').value), vars = $$('.wz-in-var').map(i => i.value.trim());
    if (soDig(tel).length < 10) return erro('Informe o WhatsApp com DDD.');
    if (!m) return erro('Escolha o modelo aprovado.');
    if (vars.some(v => !v)) return erro('Preencha todas as variáveis do modelo.');
    e.disabled = true;
    try {
      const id = await SB.rpc('wpp_iniciar_conversa', { p_telefone: tel, p_modelo: m.nome, p_idioma: m.idioma, p_variaveis: vars });
      fecharDrawer(); toast('Modelo na fila de envio. Acompanhe o status na conversa.');
      W.aberta = id; W.msgs = []; W.notas = []; W.painel = null; W.modeloSel = null; W.modo = 'msg'; W.aba = 'conversas'; W.filtro.st = 'todas';
      await wzCarregarConversas(); await wzCarregarAberta(); renderApp(); wzPresenca(); wzTrabalhar();
    } catch (err) { e.disabled = false; erro(msgErro(err)); }
  },
  'wz-transferir-ok': async () => {
    const para = $('#wzTrPara').value || null, dep = $('#wzTrDep').value || null, mot = $('#wzTrMot').value, avisar = $('#wzTrAvisar') && $('#wzTrAvisar').checked, c = wzConv(W.aberta);
    if (!para && !dep) { const x = $('#wzTrErro'); x.textContent = 'Escolha a pessoa ou o departamento.'; x.hidden = false; return; }
    if (avisar && para) { const nome = String(wzNomeP(para)).replace(/^ADMIN\s+/i, '').split(' ')[0]; await wzEnviar({ tipo: 'texto', texto: wzVariaveis(`{cliente}, vou passar seu atendimento para ${nome.charAt(0) + nome.slice(1).toLowerCase()}, que continua com você por aqui mesmo, neste número. Um instante! 😊`, c) }); }
    const r = await wzRpc('wpp_transferir', { p_conversa: W.aberta, p_perfil: para, p_departamento: dep, p_motivo: mot }, 'Conversa transferida.');
    if (r !== undefined) { fecharDrawer(); if (!wzAdmin(eu())) { W.aberta = null; renderApp(); } }
  },
  'wz-modo': e => { W.modo = e.dataset.v; const c = wzConv(W.aberta); $('#wzCompor').innerHTML = wzComporHtml(c, eu()); const t = $('#wzTexto'); if (t) t.focus(); },
  'wz-respostas': () => { W.verRespostas = !W.verRespostas; $('#wzCompor').innerHTML = wzComporHtml(wzConv(W.aberta), eu()); },
  'wz-usar-resposta': e => { const r = W.respostas.find(x => x.id === e.dataset.id), c = wzConv(W.aberta); if (!r || !c) return; W.rascunho[c.id] = wzVariaveis(r.texto, c); W.verRespostas = false; $('#wzCompor').innerHTML = wzComporHtml(c, eu()); const t = $('#wzTexto'); if (t) { t.focus(); t.setSelectionRange(t.value.length, t.value.length); } },
  'wz-enviar': async () => {
    const c = wzConv(W.aberta), t = $('#wzTexto'); if (!c || !t || ui.ocupado) return;
    const txt = t.value.trim(); if (!txt) return toast(W.modo === 'nota' ? 'Escreva a nota.' : 'Escreva a mensagem.');
    ui.ocupado = true;
    try {
      if (W.modo === 'nota') { const r = await wzRpc('wpp_anotar', { p_conversa: c.id, p_texto: txt }, 'Nota salva (só a equipe vê).'); if (r !== undefined) { W.rascunho[c.id] = ''; W.modo = 'msg'; $('#wzCompor').innerHTML = wzComporHtml(c, eu()); } }
      else if (await wzEnviar({ tipo: 'texto', texto: txt })) { W.rascunho[c.id] = ''; const x = $('#wzTexto'); if (x) { x.value = ''; x.focus(); } }
    } finally { ui.ocupado = false; }
  },
  'wz-enviar-modelo': async () => {
    const m = (W.modelos || []).find(x => x.id === W.modeloSel); if (!m) return toast('Escolha o modelo.');
    const vars = $$('.wz-var').map(i => i.value.trim()); if (vars.some(v => !v)) return toast('Preencha todas as variáveis do modelo.');
    if (await wzEnviar({ tipo: 'modelo', modelo: m.nome, idioma: m.idioma, variaveis: vars })) { W.modeloSel = null; toast('Modelo enviado.'); }
  },
  'wz-reenviar': e => wzRpc('wpp_reenviar', { p_mensagem: e.dataset.id }, 'Mensagem de novo na fila.').then(wzTrabalhar),
  'wz-arquivo': async e => {
    try { const b = await wzBlob(e.dataset.id), md = W.midias[e.dataset.id]; if (!b) return;
      if (/^image\//.test(b.tipo)) { const v = document.createElement('div'); v.className = 'viewer'; v.innerHTML = `<img src="${b.url}" alt=""><button class="x" aria-label="Fechar">×</button>`; v.onclick = () => v.remove(); document.body.appendChild(v); }
      else { const a = document.createElement('a'); a.href = b.url; a.download = md.nome_arquivo || 'arquivo'; document.body.appendChild(a); a.click(); a.remove(); } }
    catch (err) { toast(msgErro(err)); }
  },
  'wz-salvar-contato': () => { const p = {}; $$('[data-wzc]').forEach(i => { p[i.dataset.wzc] = i.value; }); return wzRpc('wpp_salvar_contato', { p_conversa: W.aberta, p }, 'Cadastro salvo.'); },
  'wz-vincular': async e => { const r = await wzRpc('wpp_vincular_prospect', { p_conversa: W.aberta, p_prospect: e.dataset.id }, 'Conversa ligada ao possível cliente.'); if (r !== undefined) fecharDrawer(); },
  'wz-desvincular': () => wzRpc('wpp_vincular_prospect', { p_conversa: W.aberta, p_prospect: null }, 'Vínculo removido.'),
  'wz-cadastrar': () => { ui.drawer = { tipo: 'wz-cadastrar' }; renderDrawer(); },
  'wz-cadastrar-ok': async () => {
    const p = { loja: $('#wzPrLoja').value, comprador: $('#wzPrComp').value, cidade: $('#wzPrCid').value, uf: $('#wzPrUf').value, email: $('#wzPrEmail').value };
    const r = await wzRpc('wpp_cadastrar_prospect', { p_conversa: W.aberta, p }, 'Possível cliente cadastrado e ligado à conversa.');
    if (r !== undefined) { fecharDrawer(); try { await carregarCRM(); } catch (e) { } }
  },
  'wz-buscar-pr': () => { ui.drawer = { tipo: 'wz-buscar-pr', q: '' }; renderDrawer(); const i = $('#wzPrBusca'); if (i) i.focus(); },
  'wz-orc': () => { ui.drawer = { tipo: 'wz-orc' }; renderDrawer(); },
  'wz-orc-novo': () => {
    const c = wzConv(W.aberta), k = wzCont(c); if (!c) return;
    const d = novoOrcEd(k.prospect_id && prospectDe(k.prospect_id) ? k.prospect_id : '');
    if (!d.prospect_id) d.cliente = { ...d.cliente, nome: k.empresa || k.nome || k.nome_perfil || '', contato: k.nome || k.nome_perfil || '', telefone: wzTel(k.telefone), email: k.email || '', cidade: k.cidade ? k.cidade + (k.uf ? '/' + k.uf : '') : '' };
    d.wpp = c.id; ui.orcEd = d; ui.view = 'orcamentos'; fecharDrawer(); renderApp(); scrollTo(0, 0);
  },
  'wz-orc-enviar': async e => {
    const o = orcDe(e.dataset.id); if (!o || ui.ocupado) return; ui.ocupado = true;
    try { toast('Gerando o PDF…'); const b = await pdfOrcamento(o);
      if (await wzSubirEEnviar(b, nomePdfOrc(o), 'application/pdf', { orcamento_id: o.id, texto: `Orçamento nº ${o.numero} da JCN Gourmet` })) { fecharDrawer(); toast('PDF do orçamento enviado.'); } }
    catch (err) { toast(msgErro(err)); } finally { ui.ocupado = false; }
  },
  // dentro do editor de orçamento aberto pelo WhatsApp
  'wz-orc-voltar': () => { const id = ui.orcEd && ui.orcEd.wpp; ui.orcEd = null; ui.view = 'whatsapp'; W.aba = 'conversas'; if (id) W.aberta = id; renderApp(); wzCarregarAberta().then(wzAtualizar).catch(() => { }); },
  'wz-orc-enviar-ed': async () => {
    if (ui.ocupado) return; const d = ui.orcEd, conv = d && d.wpp; if (!conv) return;
    ui.ocupado = true; let o;
    try { o = await salvarOrcEd(true); } finally { ui.ocupado = false; }
    if (!o) return;
    W.aberta = conv; ui.view = 'whatsapp'; ui.orcEd = null; W.aba = 'conversas'; renderApp();
    await acts['wz-orc-enviar']({ dataset: { id: o.id } });
  },
  // configurações
  'wz-ligar': e => wzSalvarCfg({ ativo: e.dataset.v === '1' }, e.dataset.v === '1' ? 'Módulo ligado.' : 'Módulo desligado.'),
  'wz-salvar-config': () => {
    const horario = {}; $$('.wzh-on').forEach(x => { if (x.checked) horario[x.dataset.d] = [$(`.wzh-ini[data-d="${x.dataset.d}"]`).value || '08:00', $(`.wzh-fim[data-d="${x.dataset.d}"]`).value || '18:00']; });
    const p = { auto_resposta: $('#wzc-auto').checked, recepcao_perfil_id: $('#wzc-recepcao_perfil_id').value, alerta_perfil_id: $('#wzc-alerta_perfil_id').value, alerta_minutos: +$('#wzc-min').value || 10,
      horario, msg_boas_vindas: $('#wzc-boas').value, msg_menu: $('#wzc-menu').value, msg_fora_horario: $('#wzc-fora').value, opcoes: wzLerOps() };
    if (p.opcoes.some(o => !o.titulo)) return toast('Cada opção precisa de um título.');
    if (p.opcoes.some(o => o.subopcoes.some(x => !x.titulo))) return toast('Cada sub-opção precisa de um título.');
    if ($('#wzc-teste')) p.conta = { teste: $('#wzc-teste').checked };
    return wzSalvarCfg(p, 'Configurações salvas.');
  },
  'wz-op-add': () => wzOpsRedesenhar([...wzLerOps(), { id: '', titulo: '', descricao: '', resposta: '', departamento: '', etiqueta: '', sub_texto: '', subopcoes: [] }]),
  'wz-sub-add': e => { const l = wzLerOps(), o = l[+e.dataset.i]; if (!o.subopcoes.length && !o.sub_texto) o.sub_texto = 'Escolha uma opção:'; o.subopcoes.push({ id: '', titulo: '', descricao: '', resposta: '', responsavel: '' }); wzOpsRedesenhar(l); },
  'wz-sub-tirar': e => { const l = wzLerOps(); l[+e.dataset.i].subopcoes.splice(+e.dataset.j, 1); wzOpsRedesenhar(l); },
  'wz-sub-mover': e => { const l = wzLerOps(), a = l[+e.dataset.i].subopcoes, j = +e.dataset.j; if (j > 0) { [a[j - 1], a[j]] = [a[j], a[j - 1]]; wzOpsRedesenhar(l); } },
  'wz-op-tirar': e => { const l = wzLerOps(); l.splice(+e.dataset.i, 1); wzOpsRedesenhar(l); },
  'wz-op-mover': e => { const l = wzLerOps(), i = +e.dataset.i; if (i > 0) { [l[i - 1], l[i]] = [l[i], l[i - 1]]; wzOpsRedesenhar(l); } },
  'wz-salvar-membros': async () => {
    try { for (const d of W.deps) await SB.rpc('wpp_salvar_membros', { p_departamento: d.id, p_perfis: $$(`.wz-memb[data-dep="${d.id}"]:checked`).map(x => x.dataset.p) }); toast('Departamentos salvos.'); await wzCarregarBase(); renderApp(); }
    catch (e) { toast(msgErro(e)); }
  },
  'wz-rr-salvar': async e => { const b = e.closest('.wz-rr-ed'), p = {}; $$('[data-rr]', b).forEach(i => { p[i.dataset.rr] = i.value; });
    if (!/^[a-z0-9_-]{2,30}$/.test(String(p.atalho).trim().toLowerCase())) return toast('Atalho: só letras minúsculas, números, - ou _ (2 a 30).');
    if (!String(p.titulo).trim() || !String(p.texto).trim()) return toast('Preencha o título e o texto.');
    try { await SB.rpc('wpp_salvar_resposta', { p_id: e.dataset.id || null, p, p_apagar: false }); toast('Resposta rápida salva.'); await wzCarregarBase(); renderApp(); } catch (err) { toast(msgErro(err)); } },
  'wz-rr-apagar': async e => { try { await SB.rpc('wpp_salvar_resposta', { p_id: e.dataset.id, p: {}, p_apagar: true }); await wzCarregarBase(); renderApp(); } catch (err) { toast(msgErro(err)); } },
  'wz-et-salvar': async e => { const b = e.closest('.wz-etq-ed'), g = k => $(`[data-et=${k}]`, b);
    if (!g('nome').value.trim()) return toast('Dê um nome para a etiqueta.');
    try { await SB.rpc('wpp_salvar_etiqueta', { p_id: e.dataset.id || null, p_nome: g('nome').value, p_cor: g('cor').value, p_ativo: g('ativo') ? g('ativo').checked : true }); toast('Etiqueta salva.'); await wzCarregarBase(); renderApp(); } catch (err) { toast(msgErro(err)); } },
  'wz-testar': async () => { try { toast('Conferindo com a Meta…'); const r = await SB.funcao('wpp-api', { acao: 'testar' }); toast(`Conexão ok: ${r.numero} (${r.nome}), qualidade ${r.qualidade || '—'}.`); W.tec = null; await wzCarregarBase(); renderApp(); } catch (e) { toast(msgErro(e)); } },
  'wz-sinc': async () => { try { toast('Buscando os modelos na Meta…'); const r = await SB.funcao('wpp-api', { acao: 'sincronizar_modelos' }); toast(`${r.modelos} modelos sincronizados.`); W.tec = null; await wzCarregarBase(); renderApp(); } catch (e) { toast(msgErro(e)); } },
  'wz-registrar': async () => { const pin = ($('#wzPin') || {}).value || ''; if (!/^\d{6}$/.test(pin)) return toast('O PIN precisa ter 6 números.');
    try { await SB.funcao('wpp-api', { acao: 'registrar', pin }); toast('Número registrado na Cloud API.'); } catch (e) { toast(msgErro(e)); } },
  'wz-assinar': async () => { try { await SB.funcao('wpp-api', { acao: 'assinar' }); toast('Avisos da conta ligados ao webhook.'); } catch (e) { toast(msgErro(e)); } },
  'wz-reprocessar': async () => { try { const n = await SB.rpc('wpp_reprocessar_eventos'); toast(`${n} avisos processados de novo.`); W.tec = null; renderApp(); } catch (e) { toast(msgErro(e)); } },
  'wz-rel': () => { W.relF = { de: $('#wzrDe').value, ate: $('#wzrAte').value }; W.rel = null; renderApp(); }
});
async function wzSalvarCfg(p, msg) {
  try { await SB.rpc('wpp_salvar_config', { p }); if (p.opcoes) W.opsEd = null; toast(msg); await wzCarregarBase(); W.tec = null; renderApp(); wzOlhar(); } catch (e) { toast(msgErro(e)); }
}
Object.assign(chgs, {
  'wz-f': e => { W.filtro[e.dataset.k] = e.value; wzAtualizar(); },
  'wz-etapa': e => wzRpc('wpp_mover_etapa', { p_conversa: W.aberta, p_etapa: e.value }, 'Etapa alterada.'),
  'wz-etiqueta': e => wzRpc('wpp_etiquetar', { p_conversa: W.aberta, p_etiqueta: e.dataset.id, p_marcar: e.checked }),
  'wz-in-modelo': e => { const dr = ui.drawer; if (!dr || dr.tipo !== 'wz-iniciar') return; dr.tel = $('#wzInTel').value; dr.vars = $$('.wz-in-var').map(i => i.value); dr.modelo = e.value; renderDrawer(); },
  'wz-modelo': e => { W.modeloSel = e.value || null; const c = wzConv(W.aberta), d = $('.wz-mais'); const aberto = d && d.open; $('#wzCompor').innerHTML = wzComporHtml(c, eu()); const d2 = $('.wz-mais'); if (d2 && aberto) d2.open = true; }
});
uploads['wz-anexo'] = async f => {
  const mime = f.type || 'application/octet-stream', t = $('#wzTexto'), leg = t && t.value.trim();
  toast('Enviando o arquivo…');
  if (await wzSubirEEnviar(f, f.name, mime, leg && !/^audio\//.test(mime) ? { texto: leg } : {})) { const c = wzConv(W.aberta); if (leg && c) { W.rascunho[c.id] = ''; if (t) t.value = ''; } toast('Arquivo enviado.'); }
};
document.addEventListener('input', ev => {
  const t = ev.target;
  if (t.id === 'wzTexto' && W.aberta) W.rascunho[W.aberta] = t.value;
  if (t.id === 'wzBusca') { W.filtro.q = t.value; clearTimeout(wzAtualizar.t); wzAtualizar.t = setTimeout(() => { const l = $('#wzLista'); if (l) l.innerHTML = wzListaHtml(eu()); }, 200); }
  if (t.id === 'wzPrBusca' && ui.drawer) { ui.drawer.q = t.value; const r = $('#wzPrRes'); if (r) { const tmp = document.createElement('div'); tmp.innerHTML = wzDrawer(ui.drawer, eu()); r.innerHTML = $('#wzPrRes', tmp).innerHTML; } }
});
document.addEventListener('keydown', ev => {
  if (ev.target.id === 'wzTexto' && ev.key === 'Enter' && !ev.shiftKey && !ev.isComposing && W.modo !== 'nota') { ev.preventDefault(); acts['wz-enviar'](); }
  if (ev.key === 'Enter' && ev.target.classList && ev.target.classList.contains('wz-card')) acts['wz-abrir'](ev.target);
});
// kanban: arrastar o cartão para outra etapa
document.addEventListener('dragstart', ev => { const c = ev.target.closest && ev.target.closest('.wz-card'); if (!c) return; ev.dataTransfer.setData('text/plain', c.dataset.id); ev.dataTransfer.effectAllowed = 'move'; c.classList.add('arrastando'); });
document.addEventListener('dragend', ev => { const c = ev.target.closest && ev.target.closest('.wz-card'); if (c) c.classList.remove('arrastando'); $$('.wz-kcol.alvo').forEach(x => x.classList.remove('alvo')); });
document.addEventListener('dragover', ev => { const k = ev.target.closest && ev.target.closest('.wz-kcol'); if (!k) return; ev.preventDefault(); $$('.wz-kcol.alvo').forEach(x => x !== k && x.classList.remove('alvo')); k.classList.add('alvo'); });
document.addEventListener('drop', async ev => {
  const k = ev.target.closest && ev.target.closest('.wz-kcol'); if (!k) return; ev.preventDefault(); k.classList.remove('alvo');
  const id = ev.dataTransfer.getData('text/plain'), c = wzConv(id); if (!c || c.etapa === k.dataset.etapa) return;
  const antes = c.etapa; c.etapa = k.dataset.etapa; wzAtualizar();
  try { await SB.rpc('wpp_mover_etapa', { p_conversa: id, p_etapa: k.dataset.etapa }); toast('Etapa: ' + (WZ_ETAPAS.find(x => x[0] === c.etapa) || [])[1]); await wzCarregarConversas(); wzAtualizar(); }
  catch (e) { c.etapa = antes; wzAtualizar(); toast(msgErro(e)); }
});
addEventListener('pagehide', () => { if (W.aberta) SB.rpc('wpp_sai_da_conversa', { p_conversa: W.aberta }).catch(() => { }); });

/* ============================================================================
   DADOS DE VERDADE (Supabase)
   As telas continuam trabalhando com o mesmo "state" do protótipo. Este arquivo:
   1. lê o banco e monta o state (o servidor só entrega o que a pessoa pode ver);
   2. quando uma tela chama salvar('parte'), compara com o último retrato do servidor,
      manda só a diferença e relê. Se o servidor recusar, avisa e volta ao que vale;
   3. cuida do que nasce no servidor: login, contas, pedidos novos e arquivos.
   ============================================================================ */
const CAT_ID = { 'colors': 'colors', 'fogoes-baixa-pressao': 'industriais', 'fogoes-alta-pressao': 'altapressao', 'fogoes-camping': 'camping', 'fornos-cavalete': 'fornos', 'fornos-avulsos': 'fornosavulsos',
  'tachos-fritadores': 'tacho', 'sanduicheiras': 'sanduicheiras', 'chapeiras': 'chapeiras', 'discos-de-arado': 'disco', 'picadores': 'picadores', 'engenhos': 'engenho', 'mesas-de-panificacao': 'mesas',
  'lanca-chamas': 'lanca', 'banquetas': 'banquetas', 'cabideiros': 'cabideiros', 'prateleiras': 'prateleiras', 'portao-pet': 'portaopet' };
const PIX_BD = { sem_comprovante: 'sem', em_analise: 'analise', verificado: 'verificado', recusado: 'recusado' }, PIX_TELA = { sem: 'sem_comprovante', analise: 'em_analise', verificado: 'verificado', recusado: 'recusado' };
const ENVIO_BD = { aguardando_pagamento: 'aguardando', em_expedicao: 'expedicao', enviado: 'enviado' }, ENVIO_TELA = { aguardando: 'aguardando_pagamento', expedicao: 'em_expedicao', enviado: 'enviado' };
const LS_SITE = 'jcn-pedidos-do-site';
const clone = o => JSON.parse(JSON.stringify(o));
const igual = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const espelho = {};                       // último retrato do servidor, por parte
const dataLocal = iso => { const t = new Date(iso); return new Date(t.getTime() - t.getTimezoneOffset() * 60000).toISOString().slice(0, 10); };
const nomeSeguro = n => String(n || 'arquivo').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^A-Za-z0-9._-]+/g, '-').replace(/^-+|-+$/g, '').slice(-80) || 'arquivo';
const slugDe = n => String(n).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'categoria';
// A loja entra com um login, mas o Supabase Auth pede um e-mail: o site forma um endereço interno com o domínio do próprio site.
// Nenhuma mensagem é enviada para ele. O endereço fica gravado na conta, então continua valendo se o site mudar de hospedagem.
function enderecoDaLoja(login) {
  const d = String(CONFIG.dominio_dos_logins || location.hostname || '').toLowerCase().replace(/^www\./, '');
  if (!/^[a-z0-9-]+(\.[a-z0-9-]+)+$/.test(d) || /^\d+(\.\d+){3}$/.test(d)) throw new Error('Preencha "dominio_dos_logins" no arquivo config.js com o domínio do site (ex.: jcngourmet.com.br).');
  return `loja-${login}@${d}`;
}
const papelAtual = () => { const u = typeof eu === 'function' ? eu() : null; return u ? u.papel : null; };
function msgErro(e) {
  const m = (e && e.message) || '';
  if (e && e.rede) return m;
  if (/row-level security|permission denied|42501/i.test(m + ' ' + (e && e.code))) return 'Você não tem permissão para fazer esta alteração.';
  if (/duplicate key|23505/i.test(m + ' ' + (e && e.code))) return /codigo/i.test(m) ? 'Já existe um produto com este código.' : /login|email/i.test(m) ? 'Já existe uma conta com este login ou e-mail.' : 'Este registro já existe.';
  if (/JWT|token/i.test(m) && e.status === 401) return 'Sua sessão terminou. Entre de novo.';
  return m || 'Não foi possível concluir. Tente de novo.';
}
// o banco devolve no máximo 1000 linhas por vez: busca em páginas até acabar
async function selTudo(tabela, consulta) {
  const tudo = [];
  for (let i = 0; ; i += 1000) { const l = await SB.sel(tabela, `${consulta}&limit=1000&offset=${i}`); tudo.push(...l); if (l.length < 1000) return tudo; }
}
function inicial() {
  const d = defaults(); d.usuarios = []; d.pedidos = []; d.daqui = []; d.arquivos = {}; d.crm = { prospects: [], ligacoes: [], orcamentos: [] }; d.rh = { cands: [], reunioes: [] };
  d.conteudo.pix = { chave: '', favorecido: '', banco: '' }; d.conteudo.loja = { ativa: false, acrescimo: 20 };
  return d;
}

/* ---------- leitura ---------- */
async function carregarCatalogo() {
  const interno = ['admin', 'vendedor', 'representante'].includes(papelAtual());
  const [cats, prods, fotos, fornos, vit, precos] = await Promise.all([
    SB.sel('categorias', 'select=*&order=ordem.asc,nome.asc'), selTudo('produtos', 'select=*&order=ordem.asc,nome.asc,id.asc'), selTudo('fotos_produto', 'select=*&order=ordem.asc,id.asc'),
    selTudo('fornos_do_fogao', 'select=*&order=ordem.asc,fogao_id.asc,forno_id.asc'), selTudo('vitrine', 'select=*&order=produto_id.asc'), interno ? selTudo('precos', 'select=produto_id,valor&order=produto_id.asc') : []]);
  // representante com produtos escolhidos pela administração: só esses, pelos valores dele (sem nenhum, a tabela inteira)
  const libRep = papelAtual() === 'representante' ? await selTudo('catalogo_loja', 'select=produto_id,preco&order=produto_id.asc').catch(() => []) : [];
  const rep = new Map(libRep.map(x => [x.produto_id, Number(x.preco)])); state.repCat = rep.size > 0;
  // acréscimo por região (estado): tabela + a % da região; sem a atualização 13 no banco, fica só a tabela
  state.regioes = interno ? (await SB.sel('regioes_preco', 'select=*&order=ordem.asc,nome.asc').catch(() => [])).map(r => ({ id: r.id, nome: r.nome, pct: Number(r.percentual) || 0, ufs: r.ufs || [], ordem: r.ordem })) : [];
  // tabela E-commerce (atualização 28): o banco só entrega para quem tem a permissão
  state.ecom = {}; if (interno) (await SB.sel('ecommerce_precos', 'select=*&order=ordem.asc').catch(() => [])).forEach(r => { state.ecom[r.produto_id] = { preco: Number(r.preco), metaQtd: r.meta_qtd, metaPreco: r.meta_preco == null ? 0 : Number(r.meta_preco), ordem: r.ordem }; });
  const catDe = new Map(cats.map(c => [c.id, CAT_ID[c.slug] || c.slug]));
  const preco = new Map(precos.map(x => [x.produto_id, Number(x.valor)])), vitr = new Map(vit.map(x => [x.produto_id, Number(x.preco)]));
  const fotosDe = {}, fornosDe2 = {};
  fotos.forEach(f => (fotosDe[f.produto_id] = fotosDe[f.produto_id] || []).push(f.caminho.startsWith('img:') ? f.caminho : 'pub:' + f.caminho));
  fornos.forEach(f => (fornosDe2[f.fogao_id] = fornosDe2[f.fogao_id] || []).push(f.forno_id));
  state.catalogo = {
    versao: 4,
    categorias: cats.map(c => ({ id: catDe.get(c.id), uuid: c.id, nome: c.nome, ativa: c.ativa, ordem: c.ordem })),
    produtos: prods.map(r => ({ id: r.id, cat: catDe.get(r.categoria_id), nome: r.nome, codigo: r.codigo || '', cor: r.cor || '', hex: r.cor_hex || '#8A8A8A', slogan: r.frase || '', historia: r.historia || '',
      specs: Array.isArray(r.especificacoes) ? r.especificacoes : [], preco: rep.size ? rep.get(r.id) || 0 : preco.get(r.id) || 0, fora: rep.size > 0 && !rep.has(r.id), vit: vitr.has(r.id) ? vitr.get(r.id) : null, grupo: r.grupo || '', grelha: r.grelha || '', sub: r.subgrupo || '',
      fornos: fornosDe2[r.id] || [], mostrar_preco: !!r.mostrar_preco, ativo: !!r.ativo, ordem: r.ordem, fotos: fotosDe[r.id] || [] }))
  };
  // os onze fogões da Linha Colors têm um apelido fixo (zilda, carlos...) usado nas faixas da abertura
  const apelido = new Map(COLORS.map(c => [c[2], c[0]]));
  state.catalogo.produtos.forEach(p => { if (p.cat === 'colors' && apelido.has(p.codigo)) p.leg = apelido.get(p.codigo); });
  const m = state.catalogo.produtos.find(p => p.leg && p.leg === ui.modelo); if (m) ui.modelo = m.id;
  espelho.catalogo = clone(state.catalogo);
  state.pronto = true;
}
async function carregarConteudo() {
  const base = inicial().conteudo, logado = !!papelAtual();
  const [linhas, cfg, pixPublico] = await Promise.all([SB.sel('conteudo_site', 'select=chave,valor'), logado ? SB.sel('configuracoes', 'select=chave,valor') : [], logado ? null : SB.rpc('pix_da_loja_site').catch(() => null)]);
  const site = (linhas.find(l => l.chave === 'site') || {}).valor, c = { ...base, ...(site || {}) };
  const de = k => (cfg.find(x => x.chave === k) || {}).valor;
  if (c.txtR === 'A mesma estrutura, outro clima. A Zilda chega com café recém-passado e pão de queijo. É o tipo de calor que não queima, acolhe.') c.txtR = base.txtR;   // a cozinha de casa agora mostra a Meire
  c.pix = { chave: '', favorecido: '', banco: '', ...((logado ? de('pix') : pixPublico) || {}) };
  c.loja = logado && de('loja_site') ? { ativa: !!de('loja_site').ativa, acrescimo: Number(de('loja_site').acrescimo) || 0 } : { ativa: state.catalogo.produtos.some(p => p.vit != null), acrescimo: null };
  state.conteudo = c; atualizarLinhas();
  espelho.conteudo = clone(state.conteudo);
}
async function carregarContas() {
  if (!SB.id) { state.usuarios = []; espelho.usuarios = []; return; }
  const [perfis, lib] = await Promise.all([selTudo('perfis', 'select=*&order=criado_em.asc,id.asc'), selTudo('catalogo_loja', 'select=*&order=loja_id.asc,produto_id.asc')]);
  const libDe = {}; lib.forEach(x => { (libDe[x.loja_id] = libDe[x.loja_id] || {})[x.produto_id] = Number(x.preco); });
  state.usuarios = perfis.map(r => ({ id: r.id, nome: r.nome, email: r.email || '', login: r.login || '', papel: r.papel, empresa: r.empresa || '', doc: r.documento || '', cidade: r.cidade || '', contato: r.contato || '',
    vendedorResp: r.vendedor_id || '', ativo: !!r.ativo, podeEcom: !!r.pode_ecommerce, senha: true, liberados: r.papel === 'ecommerce' || r.papel === 'representante' ? (libDe[r.id] || {}) : undefined }));
  espelho.usuarios = clone(state.usuarios);
}
function pedidoDe(r, itens, anexos, parcelas) {
  const comp = anexos.filter(a => a.tipo === 'comprovante_pix').sort((a, b) => a.enviado_em < b.enviado_em ? 1 : -1)[0];
  const e = r.entrega;
  return { id: r.id, numero: Number(r.numero), criado: dataLocal(r.criado_em), origem: r.origem === 'interno' ? undefined : r.origem, vendedor: r.vendedor_id, acrescimo: r.acrescimo == null ? undefined : Number(r.acrescimo), desconto: Number(r.desconto_pct) || 0,
    cliente: { nome: r.cliente_nome, doc: r.cliente_doc || '', cidade: r.cliente_cidade || '', fone: r.cliente_telefone || '', email: r.cliente_email || '',
      endereco: e ? { cep: e.cep || '', rua: e.rua || '', numero: e.numero || '', compl: e.complemento || e.compl || '', bairro: e.bairro || '', cidade: e.cidade || '', uf: e.uf || '' } : undefined },
    itens: itens.map(i => ({ produto: i.produto_id, codigo: i.codigo || '', nome: i.descricao, qtd: i.quantidade, preco: Number(i.preco_unit) })), obs: r.observacoes || '',
    pagamento: r.forma_pagamento === 'boleto' ? { forma: 'boleto', dias: r.boleto_dias || [], status: r.boleto_status, por: r.boleto_decidido_por, em: r.boleto_decidido_em ? dataLocal(r.boleto_decidido_em) : '', motivo: r.boleto_motivo || '',
      recebidas: parcelas.filter(p => p.recebida_em).map(p => p.dias) } : { forma: 'pix' },
    pix: { status: PIX_BD[r.pix_status], arquivo: comp ? comp.id : null, por: r.pix_conferido_por },
    cancelado: r.cancelado_em ? { em: dataLocal(r.cancelado_em), por: r.cancelado_por || '', motivo: r.cancelado_motivo || '' } : null,
    etiquetas: anexos.filter(a => a.tipo === 'etiqueta_envio').sort((a, b) => a.enviado_em < b.enviado_em ? -1 : 1).map(a => a.id), envio: ENVIO_BD[r.envio_status] };
}
async function carregarPedidos() {
  if (!papelAtual()) { state.pedidos = []; espelho.pedidos = []; return carregarPedidosDoSite(); }
  if (ehRH(papelAtual())) { state.pedidos = []; espelho.pedidos = []; await carregarTG(); return carregarRH(); }     // RH não vê nada de vendas
  const [peds, itens, anexos, parcelas] = await Promise.all([selTudo('pedidos', 'select=*&order=numero.desc'), selTudo('itens_pedido', 'select=*&order=id.asc'), selTudo('anexos', 'select=*&order=enviado_em.asc,id.asc'), selTudo('parcelas_boleto', 'select=*&order=pedido_id.asc,numero.asc')]);
  const por = (l, k) => { const m = {}; l.forEach(x => (m[x[k]] = m[x[k]] || []).push(x)); return m; };
  const it = por(itens, 'pedido_id'), an = por(anexos, 'pedido_id'), pa = por(parcelas, 'pedido_id');
  const locais = {}; Object.entries(state.arquivos).forEach(([k, m]) => { if (m.local) locais[k] = m; });       // arquivos escolhidos e ainda não enviados continuam na tela
  state.arquivos = locais;
  anexos.forEach(a => { state.arquivos[a.id] = { id: a.id, nome: a.nome_original, tipo: a.mime, tamanho: Number(a.tamanho_bytes), em: a.enviado_em, guardado: true, bucket: a.bucket, caminho: a.caminho, por: a.enviado_por }; });
  state.pedidos = peds.map(r => pedidoDe(r, it[r.id] || [], an[r.id] || [], pa[r.id] || []));
  espelho.pedidos = clone(state.pedidos); espelho.arquivos = clone(state.arquivos);
  await carregarPedidosDoSite();
  await carregarCRM();
  if (papelAtual() === 'admin') await carregarRH();
  await carregarTG();
}
// RH: candidaturas do "Trabalhe conosco" e reuniões
const ehRH = papel => papel === 'rh_admin' || papel === 'rh_assistente';
async function carregarRH() {
  try {
    const [c, r] = await Promise.all([selTudo('candidaturas', 'select=*&order=criado_em.desc,id.asc'), selTudo('reunioes', 'select=*&order=inicio.asc,id.asc')]);
    state.rh = { cands: c, reunioes: r };
  } catch (e) {
    if (e.rede) throw e;
    state.rh = { cands: [], reunioes: [], indisponivel: /PGRST205|42P01|does not exist|schema cache/i.test((e.code || '') + ' ' + e.message) };
  }
  if (typeof avisosRH === 'function') avisosRH();
  if (typeof limparArquivosRH === 'function') limparArquivosRH();
}
// registro de ligações e possíveis clientes (administração e vendedores)
async function carregarCRM() {
  if (papelAtual() === 'representante') { state.crm = { prospects: [], ligacoes: [], orcamentos: [] }; return carregarOrcs(); }     // representante: só os orçamentos dele
  if (!['admin', 'vendedor'].includes(papelAtual())) { state.crm = { prospects: [], ligacoes: [] }; return; }
  try {
    const [pr, lg, eq, fora, regs, lcfg, lbus, lsal] = await Promise.all([selTudo('prospects', 'select=*&order=atualizado_em.desc,id.asc'), selTudo('ligacoes', 'select=*&order=feita_em.desc,id.asc'), SB.rpc('nomes_da_equipe').catch(() => []),
      SB.rpc('lojas_de_outra_regiao').catch(() => []), SB.sel('vendas_regioes', 'select=*&order=uf.asc,ddd.asc').catch(() => []),
      SB.sel('leads_config').catch(() => []), papelAtual() === 'admin' ? selTudo('leads_buscas', 'select=*&order=em.desc,id.asc').catch(() => []) : [], SB.rpc('leads_meu_saldo').catch(() => null)]);      // busca de leads (atualização 27)
    state.crm = { prospects: pr, ligacoes: lg, equipe: eq || [], fora: fora || [], regioes: regs || [], leads: { config: (lcfg || [])[0] || null, buscas: lbus || [], saldo: lsal }, orcamentos: [] };
  } catch (e) {
    if (e.rede) throw e;
    state.crm = { prospects: [], ligacoes: [], orcamentos: [], indisponivel: /PGRST205|42P01|does not exist|schema cache/i.test((e.code || '') + ' ' + e.message) };
    return;
  }
  await carregarOrcs();
  atualizarSeloLig();
}
// orçamentos (atualização 3): se ainda não rodou, o resto das ligações continua funcionando
async function carregarOrcs() {
  try {
    const [orc, itens] = await Promise.all([selTudo('orcamentos', 'select=*&order=criado_em.desc,id.asc'), selTudo('orcamento_itens', 'select=*&order=orcamento_id.asc,ordem.asc')]);
    const de = {}; itens.forEach(i => (de[i.orcamento_id] = de[i.orcamento_id] || []).push({ ...i, quantidade: Number(i.quantidade), preco_unit: Number(i.preco_unit) }));
    const hist = orc.length ? await selTudo('orcamento_historico', 'select=*&order=em.asc,id.asc').catch(e => { if (e.rede) throw e; return []; }) : [];      // quem fechou e reabriu (atualização 26)
    const hs = {}; hist.forEach(h => (hs[h.orcamento_id] = hs[h.orcamento_id] || []).push({ ...h, total: Number(h.total) }));
    state.crm.orcamentos = orc.map(o => ({ ...o, itens: de[o.id] || [], historico: hs[o.id] || [] }));
  } catch (e) {
    if (e.rede) throw e;
    state.crm.orcIndisponivel = /PGRST205|42P01|does not exist|schema cache/i.test((e.code || '') + ' ' + e.message);
  }
}
// Loja do site: os pedidos feitos neste aparelho ficam anotados aqui (state.daqui); o andamento vem do servidor.
function lerPedidosDoSite() { try { return JSON.parse(localStorage.getItem(LS_SITE)) || []; } catch (e) { return []; } }
function guardarPedidosDoSite(l) { try { localStorage.setItem(LS_SITE, JSON.stringify(l.slice(0, 30))); } catch (e) { } }
async function andamentoDoSite(numero, doc) { return SB.rpc('acompanhar_pedido_site', { p_numero: numero, p_documento: doc }); }
function pedidoDoSite(nota, a) {
  return { id: 'site-' + nota.numero, numero: nota.numero, chave: nota.chave || null, criado: a ? dataLocal(a.criado_em) : nota.criado, origem: 'site', vendedor: null, acrescimo: nota.acrescimo,
    cliente: nota.cliente || { nome: 'Pedido nº ' + nota.numero, doc: nota.doc },
    itens: a ? a.itens.map(i => ({ produto: null, codigo: i.codigo || '', nome: i.descricao, qtd: i.quantidade, preco: Number(i.preco_unit) })) : (nota.itens || []), obs: nota.obs || '',
    pagamento: { forma: 'pix' }, pix: { status: a ? PIX_BD[a.pix] : 'sem', arquivo: null, nomeComp: nota.comprovante || '' }, etiquetas: [], envio: a ? ENVIO_BD[a.envio] : 'aguardando' };
}
async function carregarPedidosDoSite() {
  const notas = lerPedidosDoSite();
  const l = await Promise.all(notas.map(n => andamentoDoSite(n.numero, n.doc).then(a => a ? pedidoDoSite(n, a) : null).catch(() => pedidoDoSite(n, null))));
  state.daqui = l.filter(Boolean);
}
async function recarregar(parte) {
  if (parte === 'catalogo') { await carregarCatalogo(); await carregarConteudo(); }
  else if (parte === 'conteudo') { await carregarCatalogo(); await carregarConteudo(); }      // o acréscimo da loja muda os preços do site
  else if (parte === 'usuarios') await carregarContas();
  else if (parte === 'pedidos') await carregarPedidos();
}
async function carregarTudo() {
  await carregarContas();                 // primeiro: quem é a pessoa e qual o perfil dela
  await carregarCatalogo();
  await Promise.all([carregarConteudo(), carregarPedidos()]);
}

/* ---------- arquivos ---------- */
const Files = {
  mem: {}, carregando: {}, LIM: 170 * 1024,
  // guarda o arquivo escolhido; ele sobe para o servidor quando o pedido (ou o produto) é gravado
  async put(file, { imagem = false } = {}) {
    let blob = file, nome = file.name || 'arquivo', tipo = file.type || (/\.pdf$/i.test(file.name || '') ? 'application/pdf' : 'application/octet-stream');
    const paraJpeg = async (lado, limite) => { blob = await reduzirImagem(file, lado, limite); tipo = 'image/jpeg'; nome = nome.replace(/\.[^.]+$/, '') + '.jpg'; };
    if (imagem) await paraJpeg(1000, this.LIM);
    else if (tipo.startsWith('image/') && (blob.size > 900 * 1024 || !['image/jpeg', 'image/png', 'image/webp'].includes(tipo))) {     // foto grande ou em formato que o servidor não guarda (HEIC, GIF, BMP)
      try { await paraJpeg(2000, 900 * 1024); } catch (e) { if (!['image/jpeg', 'image/png', 'image/webp'].includes(tipo)) throw new Error('Não foi possível ler esta imagem. Envie em JPG, PNG ou PDF.'); blob = file; }
    }
    if (blob.size > 9.5 * 1024 * 1024) throw new Error('O arquivo passa de 10 MB.');
    const id = 'loc-' + uid(), meta = { id, nome, tipo, tamanho: blob.size, em: new Date().toISOString(), guardado: true, local: true };
    this.mem[id] = { blob, url: URL.createObjectURL(blob) }; state.arquivos[id] = meta;
    return meta;
  },
  async get(id) {
    if (this.mem[id]) return this.mem[id];
    const m = state.arquivos[id]; if (!m || !m.caminho) return null;
    try { const blob = await SB.baixar(m.bucket, m.caminho); return (this.mem[id] = { blob, url: URL.createObjectURL(blob) }); } catch (e) { return null; }
  },
  urlSync(id) { return this.mem[id] ? this.mem[id].url : TRANSP; },
  remove(id) { const m = state.arquivos[id]; if (m && m.local) { delete state.arquivos[id]; delete this.mem[id]; } else if (m) delete state.arquivos[id]; },
  // sobe um arquivo local para o bucket privado e registra o anexo no pedido
  async anexar(idLocal, pedidoId, tipoAnexo) {
    const m = state.arquivos[idLocal], f = this.mem[idLocal]; if (!m || !f) throw new Error('O arquivo escolhido se perdeu. Anexe de novo.');
    const caminho = `pedidos/${pedidoId}/${uid()}-${nomeSeguro(m.nome)}`;
    await SB.enviar('vendas', caminho, f.blob, m.tipo);
    await SB.ins('anexos', [{ tipo: tipoAnexo, bucket: 'vendas', caminho, nome_original: m.nome, mime: m.tipo, tamanho_bytes: m.tamanho, pedido_id: pedidoId, enviado_por: SB.id }]);
    delete state.arquivos[idLocal];
  },
  // sobe uma foto para o bucket público e devolve a referência que as telas usam
  async publicar(idLocal, pasta) {
    const m = state.arquivos[idLocal], f = this.mem[idLocal]; if (!m || !f) throw new Error('A foto escolhida se perdeu. Envie de novo.');
    const caminho = `${pasta}/${uid()}-${nomeSeguro(m.nome)}`;
    await SB.enviar('publico', caminho, f.blob, m.tipo); delete state.arquivos[idLocal];
    return caminho;
  }
};

/* ---------- gravação: manda só a diferença ---------- */
// Uma coisa de cada vez: gravações e releituras entram numa fila. Enquanto a fila anda, os cliques novos esperam
// (quandoLivre) e só são aplicados sobre os dados já relidos — assim nenhum clique é perdido nem grava por cima de dado velho.
const pendente = new Set(); let sincronizando = false, ocupados = 0, fila = Promise.resolve();
function naFila(fn) { ocupados++; fila = fila.then(fn).catch(() => { }).finally(() => { ocupados--; }); return fila; }
async function quandoLivre() { while (ocupados) await fila; }
function salvar(parte) {
  if (parte === 'arquivos') return;
  pendente.add(parte); naFila(rodarSync);
}
async function rodarSync() {
  if (sincronizando) return;
  sincronizando = true;
  try {
    while (pendente.size) {
      const parte = [...pendente][0]; pendente.delete(parte);
      try { await SYNC[parte](); } catch (e) { toast(msgErro(e)); }
      try { await recarregar(parte); } catch (e) { }
      redesenhar();
    }
  } finally { sincronizando = false; }
}
const SYNC = {
  async catalogo() {
    const antes = espelho.catalogo, agora = state.catalogo;
    // categorias
    for (const [i, c] of agora.categorias.entries()) {
      const a = antes.categorias.find(x => x.id === c.id);
      if (!a) { const r = await SB.ins('categorias', [{ nome: c.nome, slug: slugDe(c.nome) + '-' + uid().slice(-4), ativa: c.ativa !== false, ordem: i + 1 }]); c.uuid = r[0].id; }
      else if (a.nome !== c.nome || a.ativa !== c.ativa) await SB.upd('categorias', { id: a.uuid }, { nome: c.nome, ativa: !!c.ativa });
    }
    for (const a of antes.categorias) if (!agora.categorias.some(c => c.id === a.id)) await SB.del('categorias', { id: a.uuid });
    const catUuid = id => (agora.categorias.find(c => c.id === id) || {}).uuid;
    // produtos
    const campos = p => ({ categoria_id: catUuid(p.cat), nome: p.nome, codigo: (p.codigo || '').trim() || null, cor: p.cor || null, cor_hex: /^#[0-9A-Fa-f]{6}$/.test(p.hex || '') ? p.hex : null, frase: p.slogan || null,
      historia: p.historia || null, especificacoes: p.specs || [], grupo: p.grupo || null, grelha: p.grelha || null, subgrupo: p.sub || null, mostrar_preco: !!p.mostrar_preco, ativo: !!p.ativo });
    const novoId = {};
    for (const p of agora.produtos) {
      const a = antes.produtos.find(x => x.id === p.id);
      let id = p.id;
      if (!a) { const r = await SB.ins('produtos', [{ ...campos(p), ordem: 9000 }]); id = novoId[p.id] = r[0].id; }
      else if (!igual(campos(a), campos(p))) await SB.upd('produtos', { id }, campos(p));
      if (!a || (a.preco || 0) !== (p.preco || 0)) { if (p.preco > 0) await SB.ins('precos', [{ produto_id: id, valor: p.preco }], { conflito: 'produto_id' }); else if (a && a.preco > 0) await SB.del('precos', { produto_id: id }); }
      if (!igual(a ? a.fotos : [], p.fotos)) {
        const refs = [];
        for (const f of p.fotos) refs.push(f.startsWith('file:') ? await Files.publicar(f.slice(5), 'produtos/' + id) : f.startsWith('pub:') ? f.slice(4) : f);
        if (a) for (const f of a.fotos) if (f.startsWith('pub:') && !refs.includes(f.slice(4))) { try { await SB.apagar('publico', f.slice(4)); } catch (e) { } }
        if (a) await SB.del('fotos_produto', { produto_id: id });
        if (refs.length) await SB.ins('fotos_produto', refs.map((caminho, ordem) => ({ produto_id: id, caminho, ordem })));
      }
    }
    for (const p of agora.produtos) {       // fornos por último: o forno pode ter acabado de ser criado
      const a = antes.produtos.find(x => x.id === p.id), id = novoId[p.id] || p.id, lista = (p.fornos || []).map(f => novoId[f] || f);
      if (igual(a ? a.fornos : [], lista)) continue;
      if (a) await SB.del('fornos_do_fogao', { fogao_id: id });
      if (lista.length) await SB.ins('fornos_do_fogao', lista.map((forno_id, ordem) => ({ fogao_id: id, forno_id, ordem: ordem + 1 })));
    }
    for (const a of antes.produtos) if (!agora.produtos.some(p => p.id === a.id)) {
      await SB.del('produtos', { id: a.id });
      for (const f of a.fotos) if (f.startsWith('pub:')) { try { await SB.apagar('publico', f.slice(4)); } catch (e) { } }
    }
  },
  async usuarios() {
    for (const u of state.usuarios) { const a = (espelho.usuarios || []).find(x => x.id === u.id); if (a && a.ativo !== u.ativo) await SB.upd('perfis', { id: u.id }, { ativo: !!u.ativo }); }
  },
  async conteudo() {
    const c = state.conteudo, a = espelho.conteudo, adm = papelAtual() === 'admin';
    if (!adm) return;
    // fotos novas da galeria e das linhas sobem para o bucket público
    for (let i = 0; i < c.galeria.length; i++) if (c.galeria[i].startsWith('file:')) c.galeria[i] = 'pub:' + await Files.publicar(c.galeria[i].slice(5), 'site');
    for (const l of c.linhas) for (let i = 0; i < (l.fotos || []).length; i++) if (l.fotos[i].startsWith('file:')) l.fotos[i] = 'pub:' + await Files.publicar(l.fotos[i].slice(5), 'site');
    // fotos que saíram do site deixam de ocupar espaço no Storage
    const usadas = new Set([...c.galeria, ...c.linhas.flatMap(l => l.fotos || [])]);
    for (const f of [...a.galeria, ...a.linhas.flatMap(l => l.fotos || [])]) if (f.startsWith('pub:') && !usadas.has(f)) { try { await SB.apagar('publico', f.slice(4)); } catch (e) { } }
    const { pix, loja, ...site } = c, { pix: pixA, loja: lojaA, ...siteA } = a;
    if (!igual(site, siteA)) await SB.ins('conteudo_site', [{ chave: 'site', valor: site, atualizado_por: SB.id }], { conflito: 'chave' });
    if (!igual(pix, pixA)) await SB.ins('configuracoes', [{ chave: 'pix', valor: pix }], { conflito: 'chave' });
    if (!igual(loja, lojaA)) await SB.ins('configuracoes', [{ chave: 'loja_site', valor: { ativa: !!loja.ativa, acrescimo: Number(loja.acrescimo) || 0 } }], { conflito: 'chave' });
  },
  async pedidos() {
    if (!papelAtual()) return;
    const adm = papelAtual() === 'admin' || papelAtual() === 'financeiro';
    for (const p of state.pedidos) {
      const a = (espelho.pedidos || []).find(x => x.id === p.id); if (!a) continue;
      // arquivos novos: sobem e viram anexos (o banco põe o pedido "em análise" sozinho)
      let subiuComp = false;
      if (p.pix.arquivo && p.pix.arquivo !== a.pix.arquivo && (state.arquivos[p.pix.arquivo] || {}).local) { await Files.anexar(p.pix.arquivo, p.id, 'comprovante_pix'); subiuComp = true; }
      for (const e of p.etiquetas) if (!a.etiquetas.includes(e) && (state.arquivos[e] || {}).local) await Files.anexar(e, p.id, 'etiqueta_envio');
      for (const e of a.etiquetas) if (!p.etiquetas.includes(e)) { const m = espelho.arquivos[e]; if (m) { try { await SB.apagar(m.bucket, m.caminho); } catch (x) { } await SB.del('anexos', { id: e }); } }
      // situação do pedido
      const v = {};
      if (p.pagamento.forma !== a.pagamento.forma) { v.forma_pagamento = p.pagamento.forma; if (p.pagamento.forma === 'boleto') v.boleto_dias = p.pagamento.dias; }
      if (p.pagamento.forma === 'boleto' && a.pagamento.forma === 'boleto') {
        if (!igual(p.pagamento.dias, a.pagamento.dias)) v.boleto_dias = p.pagamento.dias;
        if (p.pagamento.status !== a.pagamento.status) { v.boleto_status = p.pagamento.status; if (p.pagamento.status === 'recusado') v.boleto_motivo = p.pagamento.motivo || null; }
      }
      if (p.pix.status !== a.pix.status && !(subiuComp && p.pix.status === 'analise') && (adm || p.pix.status === 'sem')) v.pix_status = PIX_TELA[p.pix.status];
      if (p.envio !== a.envio) v.envio_status = ENVIO_TELA[p.envio];
      if (Object.keys(v).length) { const r = await SB.upd('pedidos', { id: p.id }, v); if (!r.length) throw new Error('Você não tem permissão para alterar este pedido.'); }
      // parcelas recebidas (depois da aprovação, que é quando as parcelas nascem)
      if (p.pagamento.forma === 'boleto' && a.pagamento.forma === 'boleto') {
        const antesR = a.pagamento.recebidas || [], agoraR = p.pagamento.recebidas || [];
        for (const d of p.pagamento.dias) if (antesR.includes(d) !== agoraR.includes(d)) await SB.upd('parcelas_boleto', { pedido_id: p.id, dias: d }, { recebida_em: agoraR.includes(d) ? new Date().toISOString() : null });
      }
    }
  }
};

/* ---------- o que nasce no servidor ---------- */
const NUCLEO = {
  // login: confere a senha no servidor e só então carrega o que o perfil pode ver
  async entrar(identificador, senha, portal) {
    let email = identificador;
    if (portal === 'ecommerce' && !identificador.includes('@')) {
      email = await SB.rpc('email_do_login', { p_login: identificador });
      if (!email) { const e = new Error('Invalid login credentials'); e.code = 'invalid_credentials'; throw e; }
    }
    // na equipe interna, quem digita só o nome (ex.: adminmaster) entra como nome@domínio do site
    else if (!identificador.includes('@')) email = identificador + '@' + String(CONFIG.dominio_dos_logins || location.hostname).replace(/^www\./, '');
    await SB.entrar(email, senha);
    await carregarContas();
    const u = state.usuarios.find(x => x.id === SB.id);
    if (!u || !u.ativo) { await SB.sair(); state.usuarios = []; throw new Error('Esta conta está inativa ou ainda não foi liberada. Fale com a administração da JCN.'); }
    if (portalDe(u) !== portal) { await SB.sair(); state.usuarios = []; throw new Error('Esta conta entra pela aba ' + PORTAIS[portalDe(u)][0] + '.'); }
    sessao = u.id;
    await carregarCatalogo(); await Promise.all([carregarConteudo(), carregarPedidos()]);
    return u;
  },
  async sair() { await SB.sair(); sessao = null; state.usuarios = []; state.pedidos = []; state.arquivos = {}; await carregarCatalogo(); await Promise.all([carregarConteudo(), carregarPedidos()]); },
  // pedido do portal de vendas (vendedor, representante, administrador) ou da loja de e-commerce
  async lancarPedido({ origem, cliente, itens, obs, forma, dias, comprovante, etiquetas = [] }) {
    // uma chamada só: ou o pedido entra com todos os itens, ou não entra nada. O valor de cada item é posto pelo banco
    // (tabela de preços, ou o valor liberado para a loja); só o da administração é aceito como veio.
    const ped = await SB.rpc('lancar_pedido', {
      p_pedido: { origem, cliente_nome: cliente.nome, cliente_doc: cliente.doc || '', cliente_cidade: cliente.cidade || '', observacoes: obs || '', forma_pagamento: forma === 'boleto' ? 'boleto' : 'pix', boleto_dias: forma === 'boleto' ? dias : null },
      p_itens: itens.map(i => ({ produto_id: i.produto, quantidade: i.qtd, preco_unit: i.preco })) });
    const falhas = [];
    if (comprovante) { try { await Files.anexar(comprovante, ped.id, 'comprovante_pix'); } catch (e) { falhas.push('comprovante'); } }
    for (const e of etiquetas) { try { await Files.anexar(e, ped.id, 'etiqueta_envio'); } catch (x) { falhas.push('etiqueta'); } }
    await carregarPedidos();
    return { id: ped.id, numero: Number(ped.numero), falhas };
  },
  // pedido da loja do site: o visitante não grava em tabela nenhuma, só chama esta função do banco
  async pedidoDoSite(c, itens, comprovante) {
    const cliente = { nome: c.nome.trim(), documento: c.doc.trim(), telefone: c.fone.trim(), email: c.email.trim(), observacoes: c.obs.trim(),
      entrega: { cep: soDig(c.cep).replace(/(\d{5})(\d{3})/, '$1-$2'), rua: c.rua.trim(), numero: c.numero.trim(), complemento: c.compl.trim(), bairro: c.bairro.trim(), cidade: c.cidade.trim(), uf: c.uf } };
    const r = await SB.rpc('criar_pedido_site', { p_cliente: cliente, p_itens: itens.map(i => ({ produto_id: i.p.id, quantidade: i.qtd })) });
    const ped = Array.isArray(r) ? r[0] : r;
    const nota = { numero: Number(ped.numero), chave: ped.chave, doc: soDig(c.doc), criado: hojeISO(), acrescimo: lojaCfg().acrescimo, obs: cliente.observacoes,
      cliente: { nome: cliente.nome, doc: cliente.documento, cidade: `${cliente.entrega.cidade}, ${cliente.entrega.uf}`, fone: cliente.telefone, email: cliente.email, endereco: { ...cliente.entrega, compl: cliente.entrega.complemento } },
      itens: itens.map(({ p, preco, qtd }) => ({ produto: p.id, codigo: p.codigo, nome: rotulo(p), qtd, preco })) };
    let falhou = false;
    try { nota.comprovante = await NUCLEO.comprovanteDoSite(nota, comprovante); } catch (e) { falhou = true; }
    guardarPedidosDoSite([nota, ...lerPedidosDoSite().filter(n => n.numero !== nota.numero)]);
    await carregarPedidos();
    return { numero: nota.numero, id: 'site-' + nota.numero, falhou };
  },
  async comprovanteDoSite(nota, idLocal) {
    const m = state.arquivos[idLocal], f = Files.mem[idLocal]; if (!m || !f) throw new Error('O comprovante escolhido se perdeu. Anexe de novo.');
    const caminho = `site/${nota.chave}/${uid()}-${nomeSeguro(m.nome)}`;
    await SB.enviar('vendas', caminho, f.blob, m.tipo);
    await SB.rpc('anexar_comprovante_site', { p_numero: nota.numero, p_chave: nota.chave, p_caminho: caminho, p_nome: m.nome, p_mime: m.tipo, p_tamanho: m.tamanho });
    delete state.arquivos[idLocal];
    return m.nome;
  },
  // novo login (vendedor, representante, administrador ou loja). Quem está logado continua logado.
  async criarAcesso({ email, senha, perfil, liberados }) {
    const regras = await SB.regras().catch(() => null);
    if (regras && regras.mailer_autoconfirm === false) throw new Error('Para criar logins por aqui, desligue "Confirm email" no Supabase (Authentication, Sign In / Providers, Email) e tente de novo.');
    let novo;
    const recusa = e => new Error(/password/i.test(e.message + ' ' + e.code) ? 'O servidor recusou a senha: use pelo menos 8 caracteres, com letras e números.'
      : /email.*invalid|invalid.*email/i.test(e.message + ' ' + e.code) ? 'O servidor não aceitou o endereço ' + email + '. Confira o e-mail (ou o "dominio_dos_logins" em config.js).'
      : /rate|too many|429/i.test(e.message + ' ' + e.status) ? 'Muitos cadastros em pouco tempo. Espere um minuto e tente de novo.' : msgErro(e));
    const ja = e => /already|registered|exists/i.test(e.message + ' ' + e.code);
    try { novo = await SB.criarLogin(email, senha); }
    catch (e) {
      if (!ja(e)) throw recusa(e);
      // já existe um login com este e-mail. Se ele tem conta, o banco recusa; se está "solto" (cadastro que parou no meio,
      // ou alguém que se cadastrou por fora), o banco apaga e criamos um login novo — o antigo nunca é aproveitado.
      await SB.rpc('liberar_email', { p_email: email });
      try { novo = await SB.criarLogin(email, senha); } catch (e2) { throw ja(e2) ? new Error('Este e-mail está sendo usado em outro cadastro agora. Tente de novo em instantes.') : recusa(e2); }
    }
    await SB.ins('perfis', [{ id: novo.id, email, ...perfil }]);
    if (liberados) await NUCLEO.gravarLiberados(novo.id, {}, liberados);
    await carregarContas();
    return novo.id;
  },
  async gravarLiberados(lojaId, antes, agora) {
    const tirar = Object.keys(antes).filter(k => agora[k] == null), por = Object.keys(agora).filter(k => antes[k] !== agora[k]);
    for (let i = 0; i < tirar.length; i += 40) await SB.del('catalogo_loja', { loja_id: lojaId, produto_id: tirar.slice(i, i + 40) });     // em partes: o endereço do pedido tem tamanho máximo
    if (por.length) await SB.ins('catalogo_loja', por.map(k => ({ loja_id: lojaId, produto_id: k, preco: agora[k] })), { conflito: 'loja_id,produto_id' });
  },
  async salvarLoja(u, senha, antigo) {
    const perfil = { nome: u.nome, login: u.login, papel: 'ecommerce', empresa: u.nome, documento: u.doc || null, cidade: u.cidade || null, contato: u.contato || null, vendedor_id: u.vendedorResp, ativo: !!u.ativo };
    if (!antigo) return NUCLEO.criarAcesso({ email: enderecoDaLoja(u.login), senha, perfil, liberados: u.liberados });
    const { login, papel, ...novoP } = perfil;                      // o login e o perfil não mudam depois de criados
    if (papelAtual() !== 'admin') delete novoP.vendedor_id;
    const era = { nome: antigo.nome, empresa: antigo.nome, documento: antigo.doc || null, cidade: antigo.cidade || null, contato: antigo.contato || null, vendedor_id: antigo.vendedorResp, ativo: !!antigo.ativo };
    const muda = {}; Object.keys(novoP).forEach(k => { if (novoP[k] !== era[k]) muda[k] = novoP[k]; });       // só o que mudou nesta tela: não desfaz o que outra pessoa alterou
    if (Object.keys(muda).length) { const r = await SB.upd('perfis', { id: antigo.id }, muda); if (!r.length) throw new Error('Você não tem permissão para alterar esta conta.'); }
    await NUCLEO.gravarLiberados(antigo.id, antigo.liberados || {}, u.liberados);
    if (senha) await SB.rpc('definir_senha', { p_usuario: antigo.id, p_senha: senha });
    await carregarContas();
    return antigo.id;
  },
  async salvarCand(id, campos) { const r = await SB.upd('candidaturas', { id }, campos); if (!r.length) throw new Error('Você não tem permissão para alterar esta candidatura.'); await carregarRH(); },
  async apagarCand(c) { await SB.del('candidaturas', { id: c.id }); for (const k of new Set([c.curriculo_caminho, c.foto_caminho, ...(Array.isArray(c.arquivos) ? c.arquivos.map(x => x && x.caminho) : [])].filter(Boolean))) { try { await SB.apagar('rh', k); } catch (e) { } } await carregarRH(); },
  async agendarReuniao(r, c) {
    const x = await SB.ins('reunioes', [{ ...r, criado_por: SB.id }]);
    if (['novo', 'em_analise'].includes(c.status)) { try { await SB.upd('candidaturas', { id: c.id }, { status: 'entrevista' }); } catch (e) { } }
    await carregarRH(); return x[0];
  },
  async salvarReuniao(id, campos) { const r = await SB.upd('reunioes', { id }, campos); if (!r.length) throw new Error('Você não tem permissão para alterar esta reunião.'); await carregarRH(); },
  async tgToken(t) { await SB.rpc('tg_salvar_token', { p_token: t }); await carregarTG(); },
  async tgCodigo(nome, setores, perfil) { return SB.rpc('tg_codigo', { p_nome: nome, p_setores: setores, p_perfil: perfil }); },
  async tgTeste(id) { await SB.rpc('tg_testar', { p_destino: id }); },
  async tgSalvar(id, campos) { if (campos === null) await SB.del('tg_destinos', { id }); else await SB.upd('tg_destinos', { id }, campos); await carregarTG(); },
  async registrarLigacao(d) { const r = await SB.rpc('registrar_ligacao', { p: d }); await carregarCRM(); return r; },
  async salvarProspect(id, campos) { const r = await SB.rpc('salvar_prospect', { p_id: id, p: campos }); await carregarCRM(); return r || {}; },
  async recarregarCRM() { await carregarCRM(); },
  async apagarLigacao(id) { await SB.del('ligacoes', { id }); await carregarCRM(); },
  async apagarProspect(id) { await SB.del('prospects', { id }); await carregarCRM(); },
  async salvarRegioes(lista) {                                       // administração: grava as regiões da tela (apaga as que saíram)
    const antes = state.regioes || [], fica = new Set(lista.filter(r => r.id).map(r => r.id));
    for (const r of antes) if (!fica.has(r.id)) await SB.del('regioes_preco', { id: r.id });
    for (const r of lista) { const a = antes.find(x => x.id === r.id); if (a && a.ufs.some(u => !r.ufs.includes(u))) await SB.upd('regioes_preco', { id: r.id }, { ufs: a.ufs.filter(u => r.ufs.includes(u)) }); }   // primeiro tira os estados que mudam de região
    for (const [i, r] of lista.entries()) { const v = { nome: r.nome, percentual: r.pct, ufs: r.ufs, ordem: i + 1 }; if (r.id) await SB.upd('regioes_preco', { id: r.id }, v); else await SB.ins('regioes_preco', [v]); }
    state.regioes = (await SB.sel('regioes_preco', 'select=*&order=ordem.asc,nome.asc')).map(r => ({ id: r.id, nome: r.nome, pct: Number(r.percentual) || 0, ufs: r.ufs || [], ordem: r.ordem }));
  },
  async salvarOrcamento(d0) {
    const { regiao_id, ...d } = d0, r = await SB.rpc('salvar_orcamento', { p: d });
    if (regiao_id !== undefined) await SB.upd('orcamentos', { id: r.id }, { regiao_id }).catch(() => {});      // sem a atualização 14 no banco, só não guarda a região
    await carregarCRM(); return r; },
  async fecharOrcamento(id, p) { const r = await SB.rpc('fechar_orcamento', { p_id: id, p }); await carregarCRM(); return r; },      // só marca como fechado: não cria pedido
  async reabrirOrcamento(id) { const r = await SB.rpc('reabrir_orcamento', { p_id: id }); await carregarCRM(); return r; },
  async apagarOrcamento(id) { await SB.del('orcamentos', { id }); await carregarCRM(); },
  async definirSenha(id, senha) { await SB.rpc('definir_senha', { p_usuario: id, p_senha: senha }); },
  // usuário da equipe (não loja): criar ou editar, com os produtos e valores do representante
  async salvarUsuario(u, senha, antigo) {
    const lib = u.papel === 'representante' ? u.liberados : {};
    const perfil = { nome: u.nome, papel: u.papel, empresa: u.empresa || null, contato: u.contato || null, ativo: !!u.ativo, pode_ecommerce: !!u.podeEcom };
    if (!antigo) return NUCLEO.criarAcesso({ email: u.email, senha, perfil, liberados: Object.keys(lib).length ? lib : undefined });
    if (u.email !== (antigo.email || '').toLowerCase()) await SB.rpc('definir_email', { p_usuario: antigo.id, p_email: u.email });
    const era = { nome: antigo.nome, papel: antigo.papel, empresa: antigo.empresa || null, contato: antigo.contato || null, ativo: !!antigo.ativo, pode_ecommerce: !!antigo.podeEcom };
    const muda = {}; Object.keys(perfil).forEach(k => { if (perfil[k] !== era[k]) muda[k] = perfil[k]; });
    if (Object.keys(muda).length) { const r = await SB.upd('perfis', { id: antigo.id }, muda); if (!r.length) throw new Error('Você não tem permissão para alterar este usuário.'); }
    await NUCLEO.gravarLiberados(antigo.id, antigo.liberados || {}, lib);
    if (senha) await SB.rpc('definir_senha', { p_usuario: antigo.id, p_senha: senha });
    await carregarContas(); if (antigo.id === SB.id && 'pode_ecommerce' in muda) await carregarCatalogo();
    return antigo.id;
  },
  async cancelarPedido(id, motivo) {
    const r = await SB.upd('pedidos', { id }, motivo === null ? { cancelado_em: null } : { cancelado_em: new Date().toISOString(), cancelado_motivo: motivo || null });
    if (!r.length) throw new Error('Só a administração cancela pedidos.');
    await carregarPedidos();
  },
  async apagarPedido(id) {
    const an = await SB.sel('anexos', 'select=id,bucket,caminho&pedido_id=eq.' + id);
    const r = await SB.del('pedidos', { id }); if (!r.length) throw new Error('Só a administração apaga pedidos.');
    for (const a of an) { try { await SB.apagar(a.bucket, a.caminho); } catch (e) { } }       // o comprovante e as etiquetas saem do armazenamento
    await carregarPedidos();
  }
};

// O que as telas chamam: cada operação entra na mesma fila das gravações (uma de cada vez).
// Por dentro, as operações usam NUCLEO direto, para não esperar por si mesmas.
const API = {};
Object.keys(NUCLEO).forEach(k => { API[k] = (...a) => { let r; return naFila(() => (r = NUCLEO[k](...a))).then(() => r); }; });

/* ---------- atualização periódica: o que outra pessoa gravou aparece sem recarregar a página ---------- */
let tRelogio = null, telaVelha = false, diaTela = '';                   // telaVelha: os dados mudaram enquanto a pessoa digitava e a tela ainda não foi redesenhada
async function atualizarDigitando() {                                 // quem está digitando recebe só a bolinha do menu Ligações
  const u = eu(); if (!u || !['admin', 'vendedor'].includes(u.papel) || $('#app').hidden) return;
  const antes = JSON.stringify(state.crm);
  try { await carregarCRM(); } catch (e) { return; }
  if (antes !== JSON.stringify(state.crm)) telaVelha = true;
}
function ligarRelogio() {
  clearInterval(tRelogio); diaTela = hojeISO();
  tRelogio = setInterval(() => {
    if (document.hidden || ocupados) return;
    if (diaTela !== hojeISO()) { telaVelha = true; diaTela = hojeISO(); }          // virou o dia: os retornos de hoje entram na lista
    const a = document.activeElement;
    if (a && a.matches && a.matches('input:not([type=checkbox]):not([type=radio]):not([type=file]),textarea,select')) { naFila(atualizarDigitando); return; }      // não mexe na tela de quem está digitando
    naFila(async () => {
      const antes = JSON.stringify([state.pedidos, state.usuarios, state.daqui, state.crm, state.rh, (state.tg || {}).destinos]), dentro = !!sessao;
      try { if (dentro) await carregarContas(); await carregarPedidos(); } catch (e) { return; }
      if (dentro && sessao && !eu()) {            // a conta foi desativada enquanto a pessoa estava dentro
        try { await NUCLEO.sair(); } catch (e) { sessao = null; }
        ui.erro = 'Esta conta foi desativada. Fale com a administração da JCN.'; fecharDrawer(); if (!$('#app').hidden) renderApp(); return;
      }
      if (antes !== JSON.stringify([state.pedidos, state.usuarios, state.daqui, state.crm, state.rh, (state.tg || {}).destinos])) telaVelha = true;
      if (telaVelha) { telaVelha = !$('#app').hidden; redesenhar(); }
    });
  }, (CONFIG.segundos_entre_atualizacoes || 30) * 1000);
}

/* ---------- início ---------- */
state = inicial();
montarPalco(); renderSite(); prepararScroll(); prepararTrabalhe();
try { ui.view = sessionStorage.getItem('jcn-tela') || null; } catch (e) { }
// a sessão caiu no servidor (senha trocada, conta desativada, muito tempo sem uso): volta para a tela de login
SB.aoPerderSessao = () => {
  if (!sessao) return;
  sessao = null; state.usuarios = []; state.pedidos = []; state.arquivos = {}; ui.erro = 'Sua sessão terminou. Entre de novo.';
  fecharDrawer(); if (!$('#app').hidden) renderApp();
  carregarCatalogo().then(carregarConteudo).then(redesenhar).catch(() => { });
};
(async () => {
  let naArea = false; try { naArea = sessionStorage.getItem('jcn-area') === '1'; } catch (e) { }
  try {
    if (await SB.sessaoValida()) {                       // a pessoa já tinha entrado neste aparelho
      await carregarContas();
      const u = state.usuarios.find(x => x.id === SB.id && x.ativo);
      if (u) {
        sessao = u.id; await carregarCatalogo(); await Promise.all([carregarConteudo(), carregarPedidos()]); ligarRelogio();
        if (naArea) abrirApp(); else redesenhar();
        return;
      }
      await SB.sair(); state.usuarios = [];
    }
    await carregarCatalogo(); await Promise.all([carregarConteudo(), carregarPedidos()]);
    redesenhar(); ligarRelogio();
  } catch (e) { toast(e && e.rede ? e.message : 'Não foi possível carregar os dados agora. Atualize a página em alguns instantes.'); }
})();

})();

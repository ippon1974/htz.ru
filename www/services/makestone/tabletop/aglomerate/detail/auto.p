@header[]
<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN"
	"http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
	<!-- Copyright (c) STROYPROEKTMONTAZH | http://www.htz.ru/ -->
<html xmlns="http://www.w3.org/1999/xhtml">
<head>

<title>^title[]</title>

<meta name="viewport" content="width=device-width"/>
<meta http-equiv="Content-Type" content="text/html; charset=windows-1251" />
<meta name="description" content="^title[] | ^description[]" />
<meta name="keywords" content="^title[] | ^keywords[]" />

<script type="text/javascript" src="/js/jquery.min.js"> </script>
<script type="text/javascript" src="/js/main.js"> </script>

<link rel="stylesheet" type="text/css" href="/css/screen.css" media="all" />
<link rel="stylesheet" type="text/css" href="/services/css/style.css" media="all" />
<link rel="stylesheet" type="text/css" href="/css/print.css" media="print"/>

<link href='/services/makestone/public/css/formorder.css' rel='stylesheet' />
<link href='/services/makestone/public/css/nprogress.css' rel='stylesheet' />

<script src="https://api-maps.yandex.ru/v3/?apikey=a7577a6f-fcf7-4fda-b7d1-de5d2e28fa9e&lang=ru_RU" type="text/javascript"></script>

<link rel="shortcut icon" href="/ico.ico" /> 
<link rel="alternate" type="application/rss+xml" title="" href="http://www.htz.ru/news/rss/rss/" />
<!--[if gte IE 6]><link href="/css/ie6.css" rel="stylesheet" media="screen, projection" type="text/css" /><![endif]-->
<!--[if gte IE 7]><link href="/css/ie7.css" rel="stylesheet" media="screen, projection" type="text/css" /><![endif]-->
<script src="/js/functions.js" type="text/javascript" charset="utf-8"></script>

<style type="text/css" media="all">
a {
	text-decoration: none;
}
a:visited {
	color: Purple;
	text-decoration: none;
}
</style>
</head>


@title[]
$title[^db::getAglomerateTableTop[$.id(^form:id.int(0))]]
^if(def $title){ 
$result[Столешница из агломерата $title.aglomerate_tabletop_name для кунхи]
}{ 
$result[]
} 
#@title[]

@description[]
$description[^table::load[/_root.cfg]]
^if(^description.locate[uri;$request:uri]){ 
$result[$description.description]
}{ 
$result[]
} 
#@description[]

@keywords[]
$keywords[^table::load[/_root.cfg]]
^if(^keywords.locate[uri;$request:uri]){ 
$result[$keywords.keywords]
}{ 
$result[]
} 
#@keywords[]

@navi_sub_nav[]
 $navi_sub_nav[^table::load[/services/cutting/materials_list.cfg]]
    ^if(^navi_sub_nav.locate[uri;$request:uri]){<div style="margin: 0 0 0.8em 0^; font-size: 1.2em^;"><a href="/services/cutting/" title="Услуги гидроабразивной резки">Услуги гидроабразивной резки</a> / <strong>$navi_sub_nav.nameletter</strong></div>}{} 
#@navi_sub_nav[]

@navi_center_id[name]
$navi_center_id[^db::getAglomerateTableTop[$.id(^form:id.int(0))]]
$result[<span style="background: #FFFFCC^;">Столешница из $name $navi_center_id.aglomerate_tabletop_name</span>]
#@navi_center_id[]

@tabletop_detail[item;name]
^hMakeStone[]
$detail_tabletop_aglomerate[^db::getAglomerateTableTop[$.id(^form:id.int(0))]]
$slab_aglomerate[^db::getAglomerateSlab[$.id(^form:id.int(0))]]
$windowsill_aglomerate[^db::getAglomerateWindowsill[$.id(^form:id.int(0))]]
$step_aglomerate[^db::getAglomerateStep[$.id(^form:id.int(0))]]
$table_aglomerate[^db::getAglomerateTable[$.id(^form:id.int(0))]]

<div id="">
<h1>Столешница из $name $detail_tabletop_aglomerate.aglomerate_tabletop_name для кунхи. Образец.</h1>
</div>

<div id="makestone_show_list">

<h3>Весь цикл от замера до монтажа на вашем объекте. Расчет полной стоимости работ. Собственное производство в Москве.</h3>

<a href="/services/makestone/tabletop/$item/img/big/${detail_tabletop_aglomerate.aglomerate_tabletop_img}.webp" target="_blank" title="Столешница из $name $detail_tabletop_aglomerate.aglomerate_tabletop_name для кунхи"><img src="/services/makestone/tabletop/$item/img/list/${detail_tabletop_aglomerate.aglomerate_tabletop_img}.webp" alt="Столешница из $name $detail_tabletop_aglomerate.aglomerate_tabletop_name для кунхи" /></a>

<div id="root"></div>
<script type="text/babel" src="/services/makestone/public/js/FormOrder.js"></script>

<p>Работаем с юридическими и физическими лицами. Сотрудничаем со многими архитектурными и дизайнерскими компаниями Москвы</p>

<h3>Другие изделия из $name $detail_tabletop_aglomerate.aglomerate_tabletop_name</h3>

<ul>
<li><a href="/services/makestone/windowsill/$item/detail/id/$windowsill_aglomerate.id/" title="Подоконник из $name $windowsill_aglomerate.aglomerate_windowsill_name">Подоконник из $name $windowsill_aglomerate.aglomerate_windowsill_name</a></li>
<li><a href="/services/makestone/step/$item/detail/id/$step_aglomerate.id/" title="Ступень из $name $step_aglomerate.aglomerate_step_name">Ступень из $name $step_aglomerate.aglomerate_step_name</a></li>
<li><a href="/services/makestone/table/$item/detail/id/$table_aglomerate.id/" title="Стол из $name $table_aglomerate.aglomerate_table_name">Cтол из $name $table_aglomerate.aglomerate_table_name</a></li>
</ul>

<h3>Cлеб из $name для изготовления столешницы</h3>

<a href="/services/makestone/catalogstone/$item/detail/id/$slab_aglomerate.id/" title="Слеб из $name $slab_aglomerate.aglomerate_name"><img src="/services/makestone/catalogstone/$item/img/list/${slab_aglomerate.aglomerate_img}.webp" alt="Слеб из $name $slab_aglomerate.aglomerate_name" /></a>

^location_area[]

</div>
#@tabletop_detail[]

@works_secondary[]
<div id="makestone_show_right">
<h3>Каталог камня</h3>
</div>

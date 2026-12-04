@next[]
$mail_file_json[^file::load[text;mail.json]]
$str[$mail_file_json.text]
^if(def $str){
 $h_h[^json:parse[^untaint[as-is]{$str}]]
 localhost
 Name: $h_h.name / Phone: $h_h.phone / Email: $h_h.email / Massage: $h_h.message / check: $h_h.check / Date: $h_h.dt
}
<br />
^if(def $str){
   ^connect[$connect_string]{
      ^void:sql{insert into user_order_makestone
                  (user_check_private_agree, user_name, user_phone, user_email, user_message, user_check_private, page_title, page_uri, dt, is_published )
                     values
                  ('$h_h.user_check_private_agree', '$h_h.name', '$h_h.phone', '$h_h.email', '$h_h.message', '$h_h.check', '$h_h.page_title', '$h_h.page_uri', '$h_h.dt', '1' )
                  $last_id{^int:sql{select last_insert_id()}}
               }^sleep(2) ^sendmail[id]
     }
}
$response:location[https://$env:SERVER_NAME/api/post/order/makestone/end.json]
#@next[]

@sendmail[id]
$orderUser[^db::getOrderUseer[$id]]
^if(def $orderUser.user_name){
^mail:send[ 
   $.from[$orderUser.user_name <$orderUser.user_email>]
   $.to[Камнеобработка: <mail@htz.ru>]
   $.subject[Запрос с сайта. Камнеобработка.]
   $.text[
   $orderUser.page_title, 
   $orderUser.user_name, $orderUser.user_phone, 
   $orderUser.user_message
   -------------------------------------------------------
   $orderUser.dt
   $orderUser.page_uri
   ]
]
}
#@sendmail[]

^rem{
^if(def $str){
file:delete[/api/post/order/makestone/mail.json]
}{result[File not found!]}
$response:body[^file::load[text;/services/makestone/react/testbody/_blank.json]]
}
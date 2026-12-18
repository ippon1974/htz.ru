function FormOrder() {
  const { useState } = React;
  const { useEffect } = React;
  const { useRef } = React;
  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const [formData, setFormData] = useState({ 
    page_title:'', 
    page_uri:'', 
    user_check_private_agree:'',
    dt:'',
    name: '', 
    phone: '', 
    email: '', 
    message:'', 
    check: false
  });
  const [isFormVisible, setIsFormVisible] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const { YMapComponentsProvider , YMap, YMapDefaultSchemeLayer, YMapDefaultFeaturesLayer, YMapMarker } = ymaps3;

  const [copied, setCopied] = useState(false);
  const emailcopy = 'devstone@htz.ru';

  const handleCopy = () => {
    navigator.clipboard.writeText(emailcopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  // useEffect(() => {
  //   // Fetch your custom dark theme JSON file from the public folder or an API
  //   fetch('data/map.json')
  //     .then((res) => res.json())
  //     .then((data) => setCustomization(data))
  //     .catch((err) => console.error('Failed to load map customization JSON', err));
  // }, []);

  const mapRef = useRef(null);

  useEffect(() => {
    // Ensure ymaps3 is ready
    ymaps3.ready.then(() => {

      if (!mapRef.current) return;

      // Create the map instance
      const map = new YMap(mapRef.current,{
        location: { center: [37.425699, 55.709026], zoom: 17 }
      });

      const layer = new YMapDefaultSchemeLayer({
      //theme: 'light'
      //theme: 'dark',
      customization:[
        {
          "tags": {
            "any": [
              "water"
            ]
          },
          "elements": "geometry",
          "stylers": [
            {
              "color": "#2680ec"
            }
          ]
        },
        {
          "tags": {
            "any": [
              "landscape",
              "admin",
              "land",
              "transit"
            ]
          },
          "elements": "geometry",
          "stylers": [
            {
              "color": "#D7E7F7"
            }
          ]
        },
        {
          "tags": {
            "any": [
              "road"
            ]
          },
          "elements": "geometry",
          "stylers": [
            {
              "color": "#4E4E4E"
            }
          ]
        },
        {
          "tags": {
            "any": [
              "building"
            ]
          },
          "elements": "geometry",
          "stylers": [
            {
              "color": "#757474"
            }
          ]
        }
      ]

      });
      map.addChild(layer);

      map.addChild(new YMapDefaultFeaturesLayer());
     
      const markerElement = document.createElement('div');
      markerElement.className = 'custom-marker';
      markerElement.innerHTML = '<div>Сивек Ватер Джет</div>';

      const marker = new YMapMarker({
        coordinates: [37.425699, 55.709026],
        draggable: false
      }, markerElement);
    
      map.addChild(marker);
  
    });
  }, []);

  if (!YMap) return <div>Loading map...</div>;

 // 1. Create a reference to target the first input element
 const inputRef = useRef(null);

 useEffect(() => {
   // 2. Trigger focus as soon as the component loads into the DOM
   if (inputRef.current) {
    inputRef.current.focus();
   }
 }, [inputRef.current]); // Empty dependency array ensures this runs exactly once on mount

   const currentUrl = window.location.href;
   
   const d = new Date();
   const year = d.getFullYear();
   const month = String(d.getMonth() + 1).padStart(2, '0');
   const day = String(d.getDate()).padStart(2, '0');
   const hours = String(d.getHours()).padStart(2, '0');
   const minutes = String(d.getMinutes()).padStart(2, '0');
   const seconds = String(d.getSeconds()).padStart(2, '0');
   const formatted = `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;

  const hiddenFieldsClick = (e) => {
    const form = e.currentTarget.form;
    const fd = new FormData(form);
    const page_title = fd.get('page_title');
    const page_uri = fd.get('page_uri');
    const user_check_private_agree = fd.get('user_check_private_agree');
    const dt = fd.get('dt');
    setFormData({  ...formData, page_title: page_title, page_uri: page_uri, user_check_private_agree: user_check_private_agree,dt:dt})
  }

  const validateName = (name) => {return typeof name === 'string' && name.trim().length > 1;};
  const [name, setName] = useState('');
  const [nameValid, setNameValid] = useState(validateName(''));
  const onNameChange = (e) => {
    setName(e.target.value);
    setNameValid(validateName(e.target.value));
    setFormData({ ...formData, name: e.target.value });
 }

  const validatePhone = (phone) => {return typeof phone === 'string' && phone.trim().length > 2;};
  const [phone, setPhone] = useState('');
  const [phoneValid, setPhoneValid] = useState(validatePhone(''));
  const onPhoneChange = (e) => {
    setPhone(e.target.value);
    setPhoneValid(validatePhone(e.target.value));
    setFormData({ ...formData, phone: e.target.value });
 }

  const validateEmail = (email) => {return typeof email === 'string' && email.trim().length > 2;};
  const [email, setEmail] = useState('');
  const [emailValid, setEmailValid] = useState(validateEmail(''));
  const onEmailChange = (e) => {
    setEmail(e.target.value);
    setEmailValid(validateEmail(e.target.value));
    setFormData({ ...formData, email: e.target.value });
 }

  const validateMessage = (message) => {return typeof message === 'string' && message.trim().length > 2;};
  const [message, setMessage] = useState('');
  const [messageValid, setMessageValid] = useState(validateMessage(''));
  const onMessageChange = (e) => {
    setMessage(e.target.value);
    setMessageValid(validateMessage(e.target.value));
    setFormData({ ...formData, message: e.target.value });
 }

  const validateCheck = (check) =>  check === false;
  const [check, setCheck] = useState('');
  const [checkValid, setCheckValid] = useState(validateCheck(false));
  const onCheckChange = (e) => {
    setCheck(e.target.checked);
    setCheckValid(validateCheck(e.target.checked));
    setFormData({ ...formData, check: e.target.checked ? 1 : 0});
 }
 
  NProgress.configure({ 
    parent: '#my-container',
    showSpinner: false, 
    speed: 1050,
    trickleSpeed: 10
  });

  let textTitle = document.querySelector("title").innerText;

  // Starting of handleSubmit
  const handleSubmit = (e) => {
	  e.preventDefault();

    if(nameValid && phoneValid && emailValid && messageValid && !checkValid){
        //console.log(`Имя: ${name} Телефон: ${phone} Почта: ${email} Сообщение: ${message} Права ${check}`);
    async function getData(year) {
          try {
              const response = await fetch('https://htz.ru/api/post/order/makestone/', {
              method: 'post',
              body: JSON.stringify(formData)
              });

              if (response.ok) {
                const element = document.getElementById('success-h1');
                const element_p = document.getElementById('success-p');
                const element_adress = document.getElementById('success-adress');
                const element_copy = document.getElementById('success-copy');
                if (element || element_p  || element_adress) {
                  setTimeout(() => {
                    element.textContent = "Спасибо! Ваш запрос успешно отправлен!";
                    element_p.textContent = "Мы постараемся связаться с вами в ближайшее время! ";
                    element_adress.textContent = "Российская Федерация, 121357, г.Москва, Можайский (ЗАО), ул.Верейская,д.29 С 82";
                    element_copy.innerHTML =`&copy; 2004 &mdash;${year} «СПМ»`;
                  }, 1500);
                  }
              }
              
            // Проверяем, прошел ли запрос успешно
            if (!response.ok) {
              throw new Error('Ошибка на сервере');
            }

            const contentType = response.headers.get('content-type');
            if (!contentType || !contentType.includes('application/json')) {
                throw new Error("Сервер вернул не JSON!");
            }

            // Check if there is actually content to read
            if (response.status === 204 || response.headers.get("content-length") === "0") {
              console.log("Success, but JSON body returned.");
              return;
            }
                    
            const data = await response.json();
            console.log('Данные JSON ответ с сервера', data);
            
          } catch (error) {
            console.log(error.message);
          }
      }
      getData(year)
      } else console.log("The data form is incorrect...");
      
      setIsFormVisible(false);
      setIsLoading(true);
      NProgress.start();
      setTimeout(() => {
        setIsLoading(false);
        NProgress.done();
      }, 1500);

	};// End of handleSubmit
  
  
 if (!setIsPanelOpen) return null;

  const boxStyle = {
    backgroundColor: 'lightblue',
    padding: '20px',
    fontSize: '10em'
  };

  return (
    
    <div className="modal-content" style={{ padding: '0 10px 0 0', fontFamily: 'sans-serif'}}>

    <div className="container-order">

    <div className="txt-btn"><span>Форма обратной связи для предварительного заказа: <b>{textTitle}</b></span></div>
    <div className="btn">
      <button 
        onClick={() => setIsPanelOpen(true)}
        style={{ 
          title:'Запрос',
          border: 'none',
          transition:'color 0.15s ease-in-out', backgroundColor:'0.15s ease-in-out', borderColor: '0.15s ease-in-out', boxShadow:'0.15s ease-in-out',
          color:'#fff',
          padding: '10px 20px',
          fontSize: '14px',
          backgroundColor:'#050565',
          cursor: 'pointer'
        }}
      >
        Запрос
      </button>
    </div>


    <div className="txt-mail"><span>Электронная почта для заказа</span>:</div>
    <div className="mail-box"><span>{emailcopy}</span>

      <button
        onClick={handleCopy} 
        className="copy-btn" 
        aria-label="Скопировать почту"
        title="Скопировать почту"
      >
        {copied ? (
          /* Иконка галочки */
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        ) : (
          /* Иконка копирования */
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
            <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
          </svg>
        )}
      </button>

    </div>
    </div>
      
      {isPanelOpen && (
        <div 
          onClick={() => setIsPanelOpen(false)}
          style={{
            position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.5)', zIndex: 100
          }}
        />
      )}

      <div className="my-container" id ="my-container"
        style={{
          position: 'fixed',
          left: 0,
          right: 0,
          bottom: isPanelOpen ? '0' : '-100%',     
          padding: '20px 20px',
		      borderTopLeftRadius: '0px',
          borderTopRightRadius: '0px',
          boxShadow: '0 -2px 10px rgba(0,0,0,0.1)',
          transition: 'bottom 0.3s ease-in-out', 
          scrollBehavior: "smooth",
          zIndex: 101
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        
        {/* <h1></h1>

        <button
            onClick={() => setIsPanelOpen(false)}
            style={{ color: '#600', border: 'none', background: 'transparent', fontSize: '20px', cursor: 'pointer' }}
          >
            &times;
          </button> */}
          
        </div>
		
      <div className="modalHeight">
		
      {isFormVisible ? (

      <div style={{  }}>
    
<div className="parent">

    <div className="modal_header">
    <div className="pre-request"><span>Предварительный запрос</span></div>
    <h1>{textTitle}</h1>
    <h2>Мы постараемся ответить на ваш запрос в течении 5-6 часов в рабочее время.</h2>
    </div>

    <div className="modal_address">
      <p className="block_head">Российская Федерация, 121357, г.Москва, Можайский (ЗАО), ул.Верейская,д.29 С 82</p>
      <p className="block_head">Пн-Пт с 9:00 до 19:00. Выходные дни: суббота и воскресенье.</p>
      <p className="block_head">Электропочта: devstone@htz.ru</p>
    </div>

    <div className="modal_form">
      <form onSubmit={handleSubmit}>
      <input type="hidden" name="page_title" value={textTitle} />
      <input type="hidden" name="page_uri" id="urlInput" value={currentUrl} />
      <input type="hidden" name="user_check_private_agree" value="Я даю согласие на обработку моих персональных данных в соответствии с Политикой обработки персональных данных" />
      <input type="hidden" name="dt" value={formatted} />
               <div>
               <label htmlFor ="name">Ваше имя:</label>
               <input className="firstname" type="text" autoFocus
                id="name"
                name="name"
                //ref={inputRef}
                value={name}
                onChange={onNameChange}
                style={{backgroundColor:nameValid?'#E8F5E9':'#FFE4E1', border: nameValid?"":""}} />
               </div>

               <div>
               <label htmlFor ="phone">Телефон:</label>
               <input type="tel" 
                id="phone"
                name="phone"
                value={phone} 
                onChange={onPhoneChange}
                style={{backgroundColor:phoneValid?'#E8F5E9':'#FFE4E1', border: phoneValid?"":""}} />
               </div>

               <div>
               <label htmlFor ="email">Элетропочта:</label>
               <input type="email"
               id="email"
               name="email"
                value={email} 
                onChange={onEmailChange}
                style={{backgroundColor:emailValid?'#E8F5E9':'#FFE4E1', border: emailValid?"":""}} />
               </div>

               <div>
               <label htmlFor ="message">Сообщение:</label>
               <textarea
                id="message"
                name="message"
                value={message} 
                onChange={onMessageChange}
                style={{backgroundColor:messageValid?'#E8F5E9':'#FFE4E1', border: messageValid?"":""}} />
               </div>
            
            <div className="checkbox-container">
            <input type="checkbox"
                id="check"
                name="check"
                value={check}
                onChange={onCheckChange} 
                 />

            <label htmlFor ="check" className="policy">
            <a href="/documents/policy/agree.html" target="_blank">Я даю согласие на обработку моих персональных данных</a> в соответствии с <a href="/documents/policy/" target="_blank">Политикой обработки персональных данных</a>
            </label>
            </div>
            <div>
            <button className="button" onClick={hiddenFieldsClick}
            style={{
              backgroundColor:!nameValid || !phoneValid || !emailValid || !messageValid || checkValid?'#CCC':'#050565',
              cursor:!nameValid || !phoneValid || !emailValid || !messageValid || checkValid?'none':'pointer',
              color:!nameValid || !phoneValid || !emailValid || !messageValid || checkValid?'grey':'white'
            }}
            disabled={!nameValid || !phoneValid || !emailValid || !messageValid || checkValid} 
            type="submit">
              Отправить
            </button>
            </div>
    </form>
    </div>
    
    <div className="modal_contacts">
      <p className="block_head"></p>
    </div>

    <div className="modal_map">
    <h3>Офис и производство на карте</h3>

    <div className="map-border">
    <div ref={mapRef} style={{ width: '100%', height: '500px' }} />;``
    </div>
        
    </div>
    <div className="modal_copy">&copy; 2004&mdash;{year} «СПМ»</div>
</div>
		   </div> 
        ) : (
          <div className="success-message">
            <h1 id="success-h1"></h1>
            <p id="success-p"></p>
            <p id="success-adress"></p>
            <p id="success-copy"></p>
          </div>
        )}
		
		</div>
		
      </div>
    </div>
  );
}

// Render the component into the DOM container
        const container = document.getElementById('root');
        const root = ReactDOM.createRoot(container);
        root.render(<FormOrder />);
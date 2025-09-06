import { FaWhatsapp } from "react-icons/fa6";
import Lottie from "lottie-react";
import whatsapp_animation from '../../src/Chat with us.json'

const ChatWithUsButton = () => {
  return (
     <a href="https://wa.me/9363414353" target="blank">
      <Lottie
        animationData={whatsapp_animation}
        loop={true}
        autoplay={true}
        className=" w-full "
      />
      </a>
  );
};

export default ChatWithUsButton;
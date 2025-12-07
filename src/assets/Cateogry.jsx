import { TiThSmallOutline } from "react-icons/ti";
import { MdFreeBreakfast } from "react-icons/md";
import { TbSoup } from "react-icons/tb";
import { CiBowlNoodles } from "react-icons/ci";
import { MdOutlineFoodBank } from "react-icons/md";
import { GiFullPizza } from "react-icons/gi";
import { GiHamburger } from "react-icons/gi";

export const Cateogry = [
  {
    id: 1,
    img: <TiThSmallOutline className="text-green-500 h-[90px] w-[90px]" />,
    itemName: "All",
  },
  {
    id: 2,
    img: <MdFreeBreakfast className="text-green-500 h-[90px] w-[90px]" />,
    itemName: "breakfast",
  },
  {
    id: 3,
    img: <TbSoup className="text-green-500 h-[90px] w-[90px]" />,
    itemName: "Soups",
  },
  {
    id: 4,
    img: <CiBowlNoodles className="text-green-500 h-[90px] w-[90px]" />,
    itemName: "pasta",
  },
  {
    id: 5,
    img: <MdOutlineFoodBank className="text-green-500 h-[90px] w-[90px]" />,
    itemName: "main_course",
  },
  {
    id: 6,
    img: <GiFullPizza className="text-green-500 h-[90px] w-[90px]" />,
    itemName: "pizza",
  },
  {
    id: 7,
    img: <GiHamburger className="text-green-500 h-[90px] w-[90px]" />,
    itemName: "burger",
  },
];

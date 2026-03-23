'use client';
import { Oval } from "react-loader-spinner";

function Loading() {
  return (
    <div className="mx-7">
      <Oval
        height={30}
        width={30}
        color="#ffff"
        wrapperStyle={{}}
        wrapperClass=""
        visible={true}
        ariaLabel='oval-loading'
        secondaryColor="#4fa94d"
        strokeWidth={2}
        strokeWidthSecondary={2}
      />
    </div>
  );
}

export default Loading
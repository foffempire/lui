import PageTitle from "../components/PageTitle";
import PageLoader from "../components/PageLoader";
import { Hierarchies } from "../utils/Hierarchies";

const Hierarchy = () => {
  
  return (
    <>
      <PageTitle label="LUI Hierarchy" />

      {
        Hierarchies.map((item, index) => <section className={`min-h-[95vh] py-16 ${item.color}`} key={index}>
        <div className="container mx-auto px-9 md:px-20 lg:px-20">
           <h2 className="text-xl md:text-2xl text-gray-800 mb-6 text-center py-4 uppercase">{item.role}</h2>
          <div className="flex flex-col md:flex-row flex-wrap items-start justify-start gap-3">
            {
              item?.persons?.map((person, index) => <div className="w-full md:w-[268px]" key={index}>
              <div className="bg-white">
                <div className="w-full h-[400px] md:h-[268px]">
                  <img src={person?.image} alt="" className='w-full h-full object-cover'/>
                </div>
                <div className="p-5 py-5 flex flex-col items-center gap-3 text-center">
                  <div>{person?.names}</div>
                  <div className="w-18 border-t-2"></div>
                  <div className="text-xs text-primary">{person?.title}</div>
                </div>
              </div>
              
            </div>)
            }
            
          </div>
        </div>
      </section>
        )
      }
      <PageLoader />
    </>
  );
};

export default Hierarchy;

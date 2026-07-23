import Navbar from "./Navbar";
import Sidebar from "./Sidebar";

function Layout({ children }) {
    return (
        <>
            <Navbar />

            <div className="container-fluid">
                <div className="row">

                    <div className="col-lg-2 col-md-3 p-0">
                        <Sidebar />
                    </div>

                    <div className="col-lg-10 col-md-9">
                        <main
                            className="page-content p-4"
                            style={{
                                minHeight: "calc(100vh - 70px)",
                                backgroundColor: "#f8f9fa",
                            }}
                        >
                            {children}
                        </main>
                    </div>

                </div>
            </div>
        </>
    );
}

export default Layout;
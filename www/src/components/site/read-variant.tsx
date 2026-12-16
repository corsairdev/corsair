// Preview only: ?v=b switches the reading size and page tone so two versions
// can be compared on the same URL. Delete once one is picked.
const SCRIPT = `try{var p=new URLSearchParams(location.search).get("v");if(p==="a"||p==="b")sessionStorage.setItem("read",p);document.documentElement.dataset.read=sessionStorage.getItem("read")||"a"}catch(e){}`;

export function ReadVariant() {
	return <script dangerouslySetInnerHTML={{ __html: SCRIPT }} />;
}

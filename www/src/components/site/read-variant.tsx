// Preview only: ?v=a, ?v=b or ?v=c switches the reading size and page tone so
// the versions can be compared on the same URL. Delete once one is picked.
const SCRIPT = `try{var p=new URLSearchParams(location.search).get("v");if(p==="a"||p==="b"||p==="c")sessionStorage.setItem("read",p);document.documentElement.dataset.read=sessionStorage.getItem("read")||"a"}catch(e){}`;

export function ReadVariant() {
	return <script dangerouslySetInnerHTML={{ __html: SCRIPT }} />;
}

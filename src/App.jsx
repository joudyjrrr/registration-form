import RegistrationForm from './components/RegistrationForm'
import './App.css'

function App() {
  return (
    <div className="page">
      <aside className="sidebar">
        <div className="sidebar-content">
          <span className="logo">نُسجّل</span>
          <h1>أنشئ حسابك وابدأ رحلتك</h1>
          <p>
            انضم إلينا في دقائق معدودة. كل ما تحتاجه هو بياناتك الأساسية
            للبدء.
          </p>
          <ul className="features">
            <li>تسجيل سريع وآمن</li>
            <li>تحقق فوري من البيانات</li>
            <li>واجهة سهلة الاستخدام</li>
          </ul>
        </div>
      </aside>

      <main className="main">
        <div className="form-card">
          <div className="form-header">
            <h2>تسجيل حساب جديد</h2>
            <p>املأ النموذج أدناه لإنشاء حسابك</p>
          </div>
          <RegistrationForm />
        </div>
      </main>
    </div>
  )
}

export default App

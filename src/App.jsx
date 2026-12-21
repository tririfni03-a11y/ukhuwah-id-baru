import React, { useEffect, useState } from 'react';
import { supabase } from './supabase';
import './style.css';

function MaterialPreview({ item, onOpen }) {
  const fileUrl = item.file_url || '';
  const extension = fileUrl.split('?')[0].split('.').pop().toLowerCase();

  const [previewUrl, setPreviewUrl] = React.useState('');

  React.useEffect(() => {
  let active = true;

    const getPreview = async () => {
      const { data, error } = await supabase.storage
        .from('ukhuwah-materials')
        .createSignedUrl(fileUrl, 3600);

      if (!error && active) {
        setPreviewUrl(data.signedUrl);
      }
    };

    if (fileUrl) getPreview();

    return () => {
      active = false;
    };
  }, [fileUrl]);

  if (!previewUrl) {
    return <p>Memuat pratinjau materi...</p>;
  }

  if (['pdf'].includes(extension)) {
    return (
      <iframe
        src={previewUrl}
        title={item.title}
        width="100%"
        height="650"
        style={{ border: 'none', borderRadius: 12 }}
      />
    );
  }

  if (['jpg', 'jpeg', 'png', 'webp', 'gif'].includes(extension)) {
    return (
      <img
        src={previewUrl}
        alt={item.title}
        style={{
          width: '100%',
          maxHeight: 650,
          objectFit: 'contain',
          borderRadius: 12
        }}
      />
    );
  }

  if (['mp4', 'webm', 'ogg'].includes(extension)) {
    return (
      <video
        src={previewUrl}
        controls
        style={{ width: '100%', borderRadius: 12 }}
      />
    );
  }

  return (
    <button onClick={onOpen} className="participant-primary-button">
      Buka atau unduh materi
    </button>
  );
}

export default function App() {
  const [mode, setMode] = useState('login');
  const [showLogin, setShowLogin] = useState(false);

  const [fullName, setFullName] = useState('');
  const [nim, setNim] = useState('');
  const [angkatan, setAngkatan] = useState('');
  const [institution, setInstitution] = useState('');
  const [studyProgram, setStudyProgram] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authMessage, setAuthMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const [session, setSession] = useState(null);
  const [profile, setProfile] = useState(null);
  const [profileLoading, setProfileLoading] = useState(true);
  const [activeMenu, setActiveMenu] = useState('Beranda');
  const [selectedWeek, setSelectedWeek] = useState(1);
  const [materials, setMaterials] = useState([]);
  const [reflectionText, setReflectionText] = useState('');
const [reflectionLoading, setReflectionLoading] = useState(false);
const [savedReflections, setSavedReflections] = useState([]);
  const [reflectionWeek, setReflectionWeek] = useState(2);
  const [week8Evaluation, setWeek8Evaluation] = useState('');
const [week8Reflection, setWeek8Reflection] = useState('');
const [week8Saving, setWeek8Saving] = useState(false);
  const [previewMaterial, setPreviewMaterial] = useState(null);
const [previewUrl, setPreviewUrl] = useState('');
const [materialWeek, setMaterialWeek] = useState('2');
const [materialTitle, setMaterialTitle] = useState('');
const [materialCategory, setMaterialCategory] = useState('Mind Mapping');
const [materialDescription, setMaterialDescription] = useState('');
const [materialFile, setMaterialFile] = useState(null);
const [materialLoading, setMaterialLoading] = useState(false);

  
const [taskWeek, setTaskWeek] = useState('2');
const [taskTitle, setTaskTitle] = useState('');
const [taskInstruction, setTaskInstruction] = useState('');
const [taskDueDate, setTaskDueDate] = useState('');
const [taskLoading, setTaskLoading] = useState(false);
const [tasks, setTasks] = useState([]);
  const [taskSubmissions, setTaskSubmissions] = useState([]);
  const [myTaskSubmissions, setMyTaskSubmissions] = useState([]);
  const [participants, setParticipants] = useState([]);
  const [week8Responses, setWeek8Responses] = useState([]);
const [week8Loading, setWeek8Loading] = useState(false);
  const [certificateFile, setCertificateFile] = useState(null);
const [certificateLoading, setCertificateLoading] = useState(false);
const [certificateUrl, setCertificateUrl] = useState('');
const [participantLoading, setParticipantLoading] = useState(false);
const [submissionLoading, setSubmissionLoading] = useState(false);
  const [selectedTask, setSelectedTask] = useState('');
const [taskAnswer, setTaskAnswer] = useState('');
const [taskFile, setTaskFile] = useState(null);
const [taskSubmitting, setTaskSubmitting] = useState(false);
  const [quizWeek, setQuizWeek] = useState('2');
const [quizTitle, setQuizTitle] = useState('');
const [quizFormQuestions, setQuizFormQuestions] = useState(
  Array.from({ length: 2 }, () => ({
    questions: '',
    options: { A: '', B: '', C: '', D: '' },
    correct_answer: 'A'
  }))
);
const [quizLoading, setQuizLoading] = useState(false);
const [quizzes, setQuizzes] = useState([]);
  const [quizQuestions, setQuizQuestions] = useState([]);
const [selectedQuiz, setSelectedQuiz] = useState(null);
  const [quizAnswers, setQuizAnswers] = useState({});
const [quizSubmitting, setQuizSubmitting] = useState(false);
const [quizResult, setQuizResult] = useState(null);


  const loadMaterials = async () => {
  const { data, error } = await supabase
    .from('materials')
    .select('*')
    .eq('is_active', true)
    .order('week_id', { ascending: true })
    .order('created_at', { ascending: true });

  if (error) {
    console.error('Gagal memuat materi:', error.message);
    return;
  }

  setMaterials(data || []);
};

  const [learningProgress, setLearningProgress] = useState([]);
  const [materialCompletions, setMaterialCompletions] = useState([]);
const [progressLoading, setProgressLoading] = useState(false);

const loadLearningProgress = async () => {
  const userId = session?.user?.id;

  if (!userId) return;

  setProgressLoading(true);

  try {
    const { data, error } = await supabase
      .from('learning_progress')
      .select('*')
      .eq('user_id', userId)
      .order('week_id', { ascending: true });

    if (error) throw error;

    setLearningProgress(data || []);
  } catch (error) {
    console.error('Gagal memuat progres:', error.message);
    alert('Progres pembelajaran belum dapat dimuat.');
  } finally {
    setProgressLoading(false);
  }
};

  const loadMaterialCompletions = async () => {
  const userId = session?.user?.id;

  if (!userId) return;

  try {
    const { data, error } = await supabase
      .from('material_completions')
      .select('material_id, week_id')
      .eq('user_id', userId);

    if (error) throw error;

    setMaterialCompletions(data || []);
  } catch (error) {
    console.error('Gagal memuat penyelesaian materi:', error.message);
  }
};
  
  const handleSubmitParticipantTask = async () => {
  const userId = session?.user?.id;

  if (!userId) {
    alert('Silakan login terlebih dahulu.');
    return;
  }

  const task = tasks.find(
    item => String(item.id) === String(selectedTask)
  );

  if (!task) {
    alert('Silakan pilih tugas terlebih dahulu.');
    return;
  }

    const { data: previousSubmission, error: checkError } = await supabase
  .from('task_submissions')
  .select('id')
  .eq('user_id', userId)
  .eq('task_id', task.id)
  .maybeSingle();

if (checkError) throw checkError;

if (previousSubmission) {
  alert('Tugas ini sudah pernah dikumpulkan.');
  return;
}

  if (!taskAnswer.trim() && !taskFile) {
    alert('Isi jawaban atau unggah berkas tugas.');
    return;
  }

  if (taskFile && taskFile.size > 10 * 1024 * 1024) {
    alert('Ukuran berkas maksimal 10 MB.');
    return;
  }

  setTaskSubmitting(true);

  try {
    let fileUrl = null;

try {
  if (taskFile) {
    const safeName = taskFile.name.replace(
      /[^a-zA-Z0-9._-]/g,
      '_'
    );

    const filePath = `${userId}/${Date.now()}-${safeName}`;

    const { error: uploadError } = await supabase.storage
      .from('ukhuwah-tasks')
      .upload(filePath, taskFile);

    if (uploadError) throw uploadError;

    fileUrl = filePath;
  }

  const { error } = await supabase
    .from('task_submissions')
    .insert({
      user_id: userId,
      task_id: task.id,
      answer_text: taskAnswer.trim() || null,
      file_url: fileUrl,
      status: 'submitted',
      submitted_at: new Date().toISOString()
    });

  if (error) throw error;

} catch (error) {
  if (fileUrl) {
    await supabase.storage
      .from('ukhuwah-tasks')
      .remove([fileUrl]);
  }

  throw error;
}
    await updateLearningProgress(
      Number(task.week_id),
      { task_submitted: true }
    );

    setTaskAnswer('');
    setTaskFile(null);
    setSelectedTask('');

    alert('Tugas berhasil dikirim!');
  } catch (error) {
    console.error('Gagal mengirim tugas:', error);
    alert('Tugas gagal dikirim: ' + error.message);
  } finally {
    setTaskSubmitting(false);
  }
};

  const updateLearningProgress = async (weekId, updates) => {
  const userId = session?.user?.id;

  if (!userId) {
    alert('Silakan login terlebih dahulu.');
    return;
  }

  if (weekId < 1 || weekId > 8) return;

  try {
    const { data: existing, error: findError } = await supabase
      .from('learning_progress')
      .select('id')
      .eq('user_id', userId)
      .eq('week_id', weekId)
      .maybeSingle();

    if (findError) throw findError;

    const result = existing
      ? await supabase
          .from('learning_progress')
          .update({
            ...updates,
            updated_at: new Date().toISOString()
          })
          .eq('id', existing.id)
      : await supabase
          .from('learning_progress')
          .insert({
            user_id: userId,
            week_id: weekId,
            material_completed: false,
            task_submitted: false,
            quiz_completed: false,
            week_completed: false,
            ...updates
          });

    if (result.error) throw result.error;

    await loadLearningProgress();
await loadMaterialCompletions();
  } catch (error) {
    console.error('Gagal memperbarui progres:', error.message);
    alert('Progres gagal disimpan. Silakan coba lagi.');
  }
};
  
  const loadReflections = async () => {
  const userId = session?.user?.id;
  if (!userId) return;

  const { data, error } = await supabase
    .from('reflections')
    .select('*')
    .eq('user_id', userId)
    .gte('week_id', 2)
    .lte('week_id', 7)
    .order('week_id', { ascending: true });

  if (error) {
    console.error('Gagal memuat refleksi:', error.message);
    return;
  }

  setSavedReflections(data || []);
};
  
  const handleSaveReflection = async () => {
  const userId = session?.user?.id;

  if (!userId) {
    alert('Silakan login terlebih dahulu.');
    return;
  }

  if (reflectionWeek < 2 || reflectionWeek > 7) {
    alert('Refleksi hanya tersedia untuk minggu 2 sampai 7.');
    return;
  }

  if (!reflectionText.trim()) {
    alert('Silakan isi refleksi terlebih dahulu.');
    return;
  }

  setReflectionLoading(true);

  try {
    const { data: existing, error: findError } = await supabase
      .from('reflections')
      .select('id')
      .eq('user_id', userId)
      .eq('week_id', reflectionWeek)
      .maybeSingle();

    if (findError) throw findError;

    const result = existing
      ? await supabase
          .from('reflections')
          .update({ reflection_text: reflectionText.trim() })
          .eq('id', existing.id)
      : await supabase
          .from('reflections')
          .insert({
            user_id: userId,
            week_id: reflectionWeek,
            reflection_text: reflectionText.trim()
          });

    if (result.error) throw result.error;

    alert('Refleksi berhasil disimpan.');
    await loadReflections();
  } catch (error) {
    console.error('Gagal menyimpan refleksi:', error.message);
    alert('Refleksi belum berhasil disimpan. Silakan coba lagi.');
  } finally {
    setReflectionLoading(false);
  }
};

  
const handleSaveWeek8Responses = async () => {
  const userId = session?.user?.id;

  if (!userId) {
    alert('Silakan masuk ke akun terlebih dahulu.');
    return;
  }

  if (!week8Evaluation.trim() || !week8Reflection.trim()) {
    alert('Silakan isi evaluasi dan refleksi terlebih dahulu.');
    return;
  }

  setWeek8Saving(true);

  try {
    const { error } = await supabase
      .from('week8_responses')
      .insert([
        {
          user_id: userId,
          response_type: 'evaluasi',
          response_text: week8Evaluation.trim()
        },
        {
          user_id: userId,
          response_type: 'refleksi',
          response_text: week8Reflection.trim()
        }
      ]);

    if (error) throw error;

    alert('Evaluasi dan refleksi Minggu 8 berhasil disimpan.');

    setWeek8Evaluation('');
    setWeek8Reflection('');
  } catch (error) {
    console.error('Gagal menyimpan Minggu 8:', error);
    alert('Data belum berhasil disimpan: ' + error.message);
  } finally {
    setWeek8Saving(false);
  }
};

  useEffect(() => {
  if (session?.user?.id && activeMenu === 'Refleksi Diri') {
    loadReflections();
  }
}, [session?.user?.id, activeMenu]);
  useEffect(() => {
  if (session?.user?.id && activeMenu === 'Progres') {
    loadLearningProgress();
    loadMaterialCompletions();
    loadMyTaskSubmissions();
    loadReflections();
  }
}, [session?.user?.id, activeMenu]);
  useEffect(() => {
  if (session?.user?.id && activeMenu === 'Kuis') {
    loadQuizzes();
  }
}, [session?.user?.id, activeMenu]);
  
  useEffect(() => {
  if (session?.user?.id && activeMenu === 'Pengumpulan Tugas') {
    loadTasks();
  }
}, [session?.user?.id, activeMenu]);
  
  const loadTasks = async () => {
  const { data, error } = await supabase
    .from('tasks')
    .select('*')
    .eq('is_active', true)
    .order('week_id', { ascending: true })
    .order('created_at', { ascending: true });

  if (error) {
    console.error('Gagal memuat tugas:', error.message);
    return;
  }

  setTasks(data || []);
};


const loadWeek8Responses = async () => {
  setWeek8Loading(true);

  try {
    const { data: responses, error: responseError } = await supabase
      .from('week8_responses')
      .select('*')
      .order('created_at', { ascending: false });

    if (responseError) throw responseError;

    const userIds = [
      ...new Set((responses || []).map(item => item.user_id))
    ];

    let profilesData = [];

    if (userIds.length > 0) {
      const { data, error: profileError } = await supabase
        .from('profiles')
        .select('id, full_name, username, nim, study_program, institution')
        .in('id', userIds);

      if (profileError) throw profileError;

      profilesData = data || [];
    }

    const combinedData = (responses || []).map(item => ({
      ...item,
      participant: profilesData.find(
        profile => profile.id === item.user_id
      ) || null
    }));

    setWeek8Responses(combinedData);
  } catch (error) {
    console.error('Gagal memuat evaluasi dan refleksi:', error.message);
    alert('Data evaluasi dan refleksi belum berhasil dimuat.');
  } finally {
    setWeek8Loading(false);
  }
};

  
useEffect(() => {
  if (
    profile?.role === 'admin' &&
    activeMenu === 'Evaluasi & Refleksi Peserta'
  ) {
    loadWeek8Responses();
  }
}, [profile?.role, activeMenu]);


  const loadMyTaskSubmissions = async () => {
  const userId = session?.user?.id;

  if (!userId) return;

  const { data, error } = await supabase
    .from('task_submissions')
    .select('task_id, status')
    .eq('user_id', userId);

  if (error) {
    console.error('Gagal memuat tugas peserta:', error.message);
    return;
  }

  setMyTaskSubmissions(data || []);
};

const loadTaskSubmissions = async () => {
  setSubmissionLoading(true);

  try {
    const { data, error } = await supabase
      .from('task_submissions')
      .select(`
        *,
        profiles (
          full_name,
          username,
          nim,
          study_program
        ),
        tasks (
          title,
          week_id,
          due_date
        )
      `)
      .order('submitted_at', { ascending: false });

    if (error) throw error;

    setTaskSubmissions(data || []);
  } catch (error) {
    console.error('Gagal memuat pengumpulan tugas:', error);
    alert(`Gagal memuat pengumpulan tugas: ${error.message}`);
  } finally {
    setSubmissionLoading(false);
  }
};

const loadParticipants = async () => {
  setParticipantLoading(true);

  try {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;

    setParticipants(data || []);
  } catch (error) {
    console.error('Gagal memuat data peserta:', error);
    alert(`Gagal memuat data peserta: ${error.message}`);
  } finally {
    setParticipantLoading(false);
  }
};

  const loadQuizzes = async () => {
  const { data, error } = await supabase
    .from('quizzes')
    .select('*')
    .eq('is_active', true)
    .order('week_id', { ascending: true });

  if (error) {
    console.error('Gagal memuat kuis:', error.message);
    return;
  }

  setQuizzes(data || []);
};

 
const loadQuizQuestions = async (quizId) => {
  const { data, error } = await supabase
    .from('quiz_questions')
    .select('id, quiz_id, question, options, correct_answer')
    .eq('quiz_id', quizId);

  if (error) {
    console.error('Gagal memuat pertanyaan:', error.message);
    alert('Pertanyaan kuis gagal dimuat.');
    return;
  }

  setQuizQuestions(
  (data || []).map(q => ({
    ...q,
    questions: q.question
  }))
);
setSelectedQuiz(quizId);
};

const handleSubmitQuiz = async () => {
  const userId = session?.user?.id;

  if (!userId || !selectedQuiz) {
    alert('Silakan pilih kuis terlebih dahulu.');
    return;
  }

  if (quizQuestions.length !== 2) {
    alert('Kuis harus memiliki dua pertanyaan.');
    return;
  }

  const unanswered = quizQuestions.some(
    question => !quizAnswers[question.id]
  );

  if (unanswered) {
    alert('Silakan jawab kedua pertanyaan terlebih dahulu.');
    return;
  }

  setQuizSubmitting(true);

  try {
    const correctCount = quizQuestions.filter(
      question =>
        quizAnswers[question.id] === question.correct_answer
    ).length;

    const score = Math.round(
      (correctCount / quizQuestions.length) * 100
    );

    const { error } = await supabase
      .from('quiz_attempts')
      .insert({
        user_id: userId,
        quiz_id: selectedQuiz,
        score: score,
        answer: quizAnswers,
        completed_at: new Date().toISOString()
      });

    if (error) throw error;

    setQuizResult({
      score,
      correctCount,
      total: quizQuestions.length
    });

    alert(`Kuis berhasil dikirim. Nilaimu: ${score}`);
  } catch (error) {
    console.error('Gagal menyimpan hasil kuis:', error);
    alert(`Gagal menyimpan hasil kuis: ${error.message}`);
  } finally {
    setQuizSubmitting(false);
  }
};

const handleSaveQuiz = async (e) => {
  e.preventDefault();

  if (!quizTitle.trim()) {
    alert('Judul kuis wajib diisi.');
    return;
  }

  for (let i = 0; i < quizFormQuestions.length; i++) {
    const q = quizFormQuestions[i];

    if (!q.questions.trim()) {
      alert(`Pertanyaan ${i + 1} wajib diisi.`);
      return;
    }

    if (
      !q.options.A.trim() ||
      !q.options.B.trim() ||
      !q.options.C.trim() ||
      !q.options.D.trim()
    ) {
      alert(`Semua pilihan jawaban pertanyaan ${i + 1} wajib diisi.`);
      return;
    }
  }

  setQuizLoading(true);

  try {
    const { data: quizData, error: quizError } = await supabase
      .from('quizzes')
      .insert({
        week_id: Number(quizWeek),
        title: quizTitle.trim(),
        is_active: true
      })
      .select()
      .single();

    if (quizError) throw quizError;

   const questionRows = quizFormQuestions.map((q) => ({
  quiz_id: quizData.id,
  question: q.questions.trim(),
  options: q.options,
  correct_answer: q.correct_answer
}));

    const { error: questionError } = await supabase
      .from('quiz_questions')
      .insert(questionRows);

    if (questionError) {
      await supabase
        .from('quizzes')
        .delete()
        .eq('id', quizData.id);

      throw questionError;
    }

    alert('Kuis beserta 2 pertanyaan berhasil disimpan!');

    setQuizTitle('');
    setQuizFormQuestions(
      Array.from({ length: 2 }, () => ({
        questions: '',
        options: { A: '', B: '', C: '', D: '' },
        correct_answer: 'A'
      }))
    );

    await loadQuizzes();

  } catch (error) {
    console.error('Gagal menyimpan kuis:', error);
    alert(`Gagal menyimpan kuis: ${error.message}`);
  } finally {
    setQuizLoading(false);
  }
};
  
const handleUploadTask = async (e) => {
  e.preventDefault();

  if (!taskTitle.trim()) {
    alert('Judul tugas wajib diisi.');
    return;
  }

  if (!taskInstruction.trim()) {
    alert('Instruksi tugas wajib diisi.');
    return;
  }

  if (!taskDueDate) {
    alert('Batas pengumpulan tugas wajib diisi.');
    return;
  }

  setTaskLoading(true);

  try {
    const { error } = await supabase
      .from('tasks')
      .insert({
        week_id: Number(taskWeek),
        title: taskTitle.trim(),
        instructions: taskInstruction.trim(),
        due_date: taskDueDate,
        is_active: true
      });

    if (error) throw error;

    alert('Tugas berhasil disimpan!');

    setTaskTitle('');
    setTaskInstruction('');
    setTaskDueDate('');

    await loadTasks();
  } catch (error) {
    console.error('Gagal menyimpan tugas:', error);
    alert(`Gagal menyimpan tugas: ${error.message}`);
  } finally {
    setTaskLoading(false);
  }
};
  
  const handleUploadMaterial = async (e) => {
  e.preventDefault();

    if (!materialTitle.trim()) {
  alert('Judul materi wajib diisi.');
  return;
}
  if (!materialFile) {
    alert('Silakan pilih file materi terlebih dahulu.');
    return;
  }

  if (materialFile.size > 10 * 1024 * 1024) {
    alert('Ukuran file maksimal 10 MB.');
    return;
  }

  setMaterialLoading(true);

  try {
    const user = session?.user;

    if (!user) {
      throw new Error('Sesi login tidak ditemukan. Silakan masuk kembali.');
    }

    const safeName = materialFile.name.replace(/[^a-zA-Z0-9._-]/g, '_');
    const filePath = `${user.id}/${Date.now()}-${safeName}`;

    const { error: uploadError } = await supabase.storage
      .from('ukhuwah-materials')
      .upload(filePath, materialFile);

    if (uploadError) throw uploadError;

    const { error: insertError } = await supabase
      .from('materials')
      .insert({
        week_id: Number(materialWeek),
        title: materialTitle,
        category: materialCategory,
        description: materialDescription,
        file_url: filePath,
        is_active: true
      });

    if (insertError) {
      await supabase.storage
        .from('ukhuwah-materials')
        .remove([filePath]);

      throw insertError;
    }

    alert('Materi berhasil diunggah!');
    await loadMaterials();
    
    setMaterialTitle('');
    setMaterialDescription('');
    setMaterialFile(null);

  } catch (error) {
    console.error('Gagal mengunggah materi:', error);
    alert(`Gagal mengunggah materi: ${error.message}`);
  } finally {
    setMaterialLoading(false);
  }
};

  
const handleUploadCertificate = async (e) => {
  e.preventDefault();

  if (!certificateFile) {
    alert('Silakan pilih file PDF sertifikat.');
    return;
  }

  if (certificateFile.type !== 'application/pdf') {
    alert('File sertifikat harus berformat PDF.');
    return;
  }

  if (certificateFile.size > 10 * 1024 * 1024) {
    alert('Ukuran file maksimal 10 MB.');
    return;
  }

  setCertificateLoading(true);

  try {
    const user = session?.user;

    if (!user) {
      throw new Error('Silakan masuk kembali.');
    }

    const { error } = await supabase.storage
      .from('UKHUWAH-CERTIFICATES')
      .upload('sertifikat-ukhuwah.pdf', certificateFile, {
        upsert: true,
        contentType: 'application/pdf'
      });

    if (error) throw error;

    alert('Sertifikat berhasil diunggah!');
    setCertificateFile(null);

  } catch (error) {
    console.error('Gagal mengunggah sertifikat:', error);
    alert(`Gagal mengunggah sertifikat: ${error.message}`);
  } finally {
    setCertificateLoading(false);
  }
};


const handleLoadCertificate = async () => {
  setCertificateLoading(true);

  try {
    const { data, error } = await supabase.storage
      .from('UKHUWAH-CERTIFICATES')
      .createSignedUrl('sertifikat-ukhuwah.pdf', 3600);

    if (error) throw error;

    setCertificateUrl(data.signedUrl);
  } catch (error) {
    console.error('Gagal membuka sertifikat:', error);
    alert('Sertifikat belum tersedia atau belum berhasil dimuat.');
  } finally {
    setCertificateLoading(false);
  }
};

  useEffect(() => {
    let mounted = true;

    const loadProfile = async (user) => {
      if (!user) {
        if (mounted) setProfile(null);
        return;
      }

      const { data, error } = await supabase
        .from('profiles')
        .select('full_name, nim, angkatan, institution, study_program, role')
        .eq('id', user.id)
        .maybeSingle();

      if (mounted) {
        if (error) {
          console.error('Gagal mengambil profil:', error.message);
        }

        setProfile(data || {
          full_name: user.user_metadata?.full_name || user.email,
          nim: user.user_metadata?.nim || '',
          angkatan: user.user_metadata?.angkatan || '',
          institution: user.user_metadata?.institution || '',
          study_program: user.user_metadata?.study_program || '',
          role: 'participant'
        });
      }
    };

    const initializeSession = async () => {
      const { data } = await supabase.auth.getSession();

      if (!mounted) return;

      const currentSession = data.session;
      setSession(currentSession);

      await loadProfile(currentSession?.user || null);

      if (mounted) setProfileLoading(false);
    };

    initializeSession();

    const { data: authListener } = supabase.auth.onAuthStateChange(
      (_event, nextSession) => {
        if (!mounted) return;

        setSession(nextSession);

        if (!nextSession) {
          setProfile(null);
          setProfileLoading(false);
        } else {
          setProfileLoading(true);

          Promise.resolve()
            .then(() => loadProfile(nextSession.user))
            .finally(() => {
              if (mounted) setProfileLoading(false);
            });
        }
      }
    );

    return () => {
      mounted = false;
      authListener.subscription.unsubscribe();
    };
  }, []);
    useEffect(() => {
  if (!profileLoading && profile) {
    setActiveMenu(
      profile.role === 'admin' ? 'Beranda Admin' : 'Beranda'
    );

    loadMaterials();
  }
}, [profile, profileLoading]);
  const weeks = [
    'Pengenalan',
    'Apa Itu Bullying?',
    'Mengapa Terjadi Bullying?',
    'Mengapa Menjadi Pembully?',
    'Apa Bahaya Bullying?',
    'Cara Mencegah Bullying!',
    'Ayo Bangkit dari Bullying!',
    'Evaluasi dan Refleksi'
  ];

const handleAuth = async () => {
  setAuthMessage('');

  if (!email.trim() || !password) {
    setAuthMessage('Email dan password wajib diisi.');
    return;
  }

  setLoading(true);

  try {
    if (mode === 'register') {
      if (
        !fullName ||
        !nim ||
        !angkatan ||
        !institution ||
        !studyProgram
      ) {
        setAuthMessage('Semua data pendaftaran wajib diisi.');
        return;
      }

      const { error } = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: {
          data: {
            full_name: fullName,
            nim,
            angkatan,
            institution,
            study_program: studyProgram
          }
        }
      });

      if (error) throw error;

      setAuthMessage(
        'Pendaftaran berhasil. Silakan periksa email untuk konfirmasi akun jika diminta.'
      );

      return;
    }

    const { data, error } =
      await supabase.auth.signInWithPassword({
        email: email.trim(),
        password
      });

    if (error) throw error;

    if (data.session) {
      setShowLogin(false);
      setAuthMessage('');
    }

  } catch (error) {
    setAuthMessage(error.message || 'Terjadi kesalahan.');
  } finally {
    setLoading(false);
  }
};

  const openLogin = () => {
    setMode('login');
    setShowLogin(true);
  };

  const closeLogin = () => {
    setShowLogin(false);
  };

  if (profileLoading) {
    return (
      <div className="app">
        <div style={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#176044',
          fontWeight: 700
        }}>
          Memuat UKHUWAH.ID...
        </div>
      </div>
    );
  }
  
if (session) {
  const participantName =
    profile?.full_name ||
    session.user?.user_metadata?.full_name ||
    session.user?.email ||
    'Peserta';

  const values = [
  {
    icon: '✧',
    title: 'Peduli',
    desc: 'Kepedulian membuat kita lebih kuat.',
    color: '#E4EFE5'
  },
  {
    icon: '❖',
    title: 'Menghargai',
    desc: 'Perbedaan bukan alasan untuk merendahkan.',
    color: '#DFEBEA'
  },
  {
    icon: '✦',
    title: 'Melindungi',
    desc: 'Bersama menciptakan lingkungan aman.',
    color: '#F2E5D7'
  },
  {
    icon: '❋',
    title: 'Menghormati',
    desc: 'Rasa hormat membangun kedamaian.',
    color: '#F1EBD9'
  }
];

  const weekIcons = ['✦', '◎', '◈', '◇', '○', '✧', '❋', '✺'];
  const weekDecorations = [
  '📖', '🔍', '💭', '🧠',
  '⚠️', '🛡️', '🌱', '🏆'
];


const participantMenuItems = [
  { name: 'Beranda', icon: '⌂' },
  { name: 'Petunjuk Penggunaan', icon: 'ⓘ' },
  { name: 'Pembelajaran', icon: '▤' },
  { name: 'Perpustakaan Materi', icon: '▣' },
  { name: 'Pengumpulan Tugas', icon: '➤' },
  { name: 'Kuis', icon: '✓' },
  { name: 'Refleksi Diri', icon: '♡' },
  { name: 'Progres', icon: '▥' },
  { name: 'Sertifikat', icon: '🏅' },
  { name: 'Profil', icon: '●' }
];
  
const adminMenuItems = [
  { name: 'Beranda Admin', icon: '⌂' },
  { name: 'Kelola Materi', icon: '▤' },
  { name: 'Kelola Tugas', icon: '➤' },
  { name: 'Kelola Kuis', icon: '✓' },
  { name: 'Pengumpulan Tugas Peserta', icon: '▣' },
  { name: 'Data Peserta', icon: '●' },
  { name: 'Evaluasi & Refleksi Peserta', icon: '✎' },
  { name: 'Kelola Sertifikat', icon: '🏅' }
];

  
const handleLogout = async () => {
  const { error } = await supabase.auth.signOut();

  if (error) {
    setAuthMessage(error.message || 'Gagal keluar dari akun.');
    return;
  }

  setActiveMenu('Beranda');
  setShowLogin(false);
};

const menuItems = profile?.role === 'admin'
  ? adminMenuItems
  : participantMenuItems;

  
const handleOpenMaterial = async (item) => {
  console.log('TOMBOL BUKA MATERI DIKLIK', item);
  
  try {
    const { data, error } = await supabase.storage
      .from('ukhuwah-materials')
      .createSignedUrl(item.file_url, 3600);

    if (error) throw error;
    console.log('Path file:', item.file_url);
console.log('Signed URL:', data?.signedUrl);

   setPreviewMaterial(item);
setPreviewUrl(data.signedUrl);

console.log('PREVIEW STATE DIATUR', item.file_url);
  } catch (error) {
    console.error('Gagal membuka materi:', error);
    alert('Materi belum dapat ditampilkan. Silakan coba lagi.');
  }
};
  
const handleDeleteMaterial = async (item) => {
  const confirmed = window.confirm(
    `Yakin ingin menghapus materi "${item.title}"?`
  );

  if (!confirmed) return;

  const { error: storageError } = await supabase.storage
    .from('ukhuwah-materials')
    .remove([item.file_url]);

  if (storageError) {
    alert('File gagal dihapus: ' + storageError.message);
    return;
  }

  const { error } = await supabase
    .from('materials')
    .delete()
    .eq('id', item.id);

  if (error) {
    alert('Data materi gagal dihapus: ' + error.message);
    return;
  }

  alert('Materi berhasil dihapus.');
  await loadMaterials();
};


  return (
    <main className="participant-dashboard">
      <aside className="participant-sidebar">
        <div className="participant-brand">
          <h2>🌿 UKHUWAH.ID</h2>
          <p>Ruang Kebersamaan</p>
        </div>

        <p className="participant-menu-label">
  {profile?.role === 'admin' ? 'MENU ADMIN' : 'MENU PESERTA'}
</p>

        <nav>
          {menuItems.map((item) => (
            <button
              key={item.name}
              onClick={() => setActiveMenu(item.name)}
              className={`participant-nav ${activeMenu === item.name ? 'active' : ''}`}
            >
              <span style={{ fontSize: 21, width: 25 }}>{item.icon}</span>
              {item.name}
            </button>
          ))}
        </nav>

        <div className="participant-sidebar-quote">
          Bersama, kita ciptakan lingkungan kampus yang saling menghargai.
        </div>
      </aside>

      <div className="participant-main">
        <header className="participant-topbar">
          <div>
            <div className="participant-topbar-title">🌿 Ruang Kebersamaan</div>
            <div className="participant-topbar-subtitle">
              Belajar peduli, tumbuh bersama.
            </div>
          </div>

          <div className="participant-user">
            <span>Halo, {participantName}</span>
            <button className="participant-logout" onClick={handleLogout}>
              ↪ Keluar
            </button>
          </div>
        </header>

        <section className="participant-content">
          
   {activeMenu === 'Beranda Admin' && (
  <div className="admin-dashboard">
    <div className="participant-hero">
      <div className="participant-hero-copy">
        <span className="participant-eyebrow">
          ADMINISTRATOR UKHUWAH.ID
        </span>

        <h1>
          Selamat Datang di
          <br />
          Dashboard Admin.
        </h1>

        <p>
          Kelola pembelajaran, materi, tugas, kuis,
          dan perkembangan peserta UKHUWAH.ID.
        </p>
      </div>
    </div>

    <div className="admin-dashboard-cards">
      <button onClick={() => setActiveMenu('Kelola Materi')}>
        <span>📚</span>
        <h3>Kelola Materi</h3>
        <p>Unggah dan atur materi pembelajaran.</p>
      </button>

      <button onClick={() => setActiveMenu('Kelola Tugas')}>
        <span>📝</span>
        <h3>Kelola Tugas</h3>
        <p>Buat dan kelola tugas mingguan.</p>
      </button>

      <button onClick={() => setActiveMenu('Kelola Kuis')}>
        <span>✓</span>
        <h3>Kelola Kuis</h3>
        <p>Buat kuis untuk setiap minggu.</p>
      </button>

     <button onClick={() => {
  setActiveMenu('Pengumpulan Tugas Peserta');
  loadTaskSubmissions();
}}>
        <span>📂</span>
        <h3>Pengumpulan Tugas</h3>
        <p>Periksa tugas yang dikirim peserta.</p>
      </button>

      <button onClick={() => {
  setActiveMenu('Data Peserta');
  loadParticipants();
}}>
        <span>👥</span>
        <h3>Data Peserta</h3>
        <p>Lihat data peserta program.</p>
      </button>
    </div>
  </div>
)}       


{activeMenu === 'Kelola Materi' && (
  <div className="admin-dashboard">
    <div className="participant-hero">
      <div className="participant-hero-copy">
        <span className="participant-eyebrow">
          ADMINISTRATOR UKHUWAH.ID
        </span>
        <h1>Kelola Materi Pembelajaran</h1>
        <p>Unggah dan atur materi pembelajaran untuk setiap minggu.</p>
      </div>
    </div>

    
<form onSubmit={handleUploadMaterial} className="material-form">
  <div className="material-form-heading">
    <span className="material-form-eyebrow">PENGELOLAAN PEMBELAJARAN</span>
    <h2>Unggah Materi Baru</h2>
    <p>Tambahkan materi pembelajaran agar dapat diakses oleh peserta UKHUWAH.ID.</p>
  </div>

  <div className="material-form-grid">
    <div className="material-form-group">
      <label>Minggu Pembelajaran</label>
      <select
        value={materialWeek}
        onChange={(e) => setMaterialWeek(e.target.value)}
      >
        {[2, 3, 4, 5, 6, 7].map((week) => (
          <option key={week} value={week}>Minggu {week}</option>
        ))}
      </select>
    </div>

    <div className="material-form-group">
      <label>Kategori Materi</label>
      <select
        value={materialCategory}
        onChange={(e) => setMaterialCategory(e.target.value)}
      >
        {[
          'Mind Mapping',
          'Qiraah Ayat',
          'Qiraah Hadis',
          'PPT',
          'Video Penjelasan Materi',
          'Kisah Inspiratif',
          'Video Role Playing',
          'Studi Kasus'
        ].map((category) => (
          <option key={category} value={category}>{category}</option>
        ))}
      </select>
    </div>
  </div>

  <div className="material-form-group">
    <label>Judul Materi</label>
    <input
      type="text"
      value={materialTitle}
      onChange={(e) => setMaterialTitle(e.target.value)}
      placeholder="Contoh: Mengenal Bullying di Lingkungan Kampus"
      required
    />
  </div>

  <div className="material-form-group">
    <label>Deskripsi Materi</label>
    <textarea
      value={materialDescription}
      onChange={(e) => setMaterialDescription(e.target.value)}
      placeholder="Tuliskan penjelasan singkat mengenai materi..."
      rows="4"
    />
  </div>

  <div className="material-form-group">
    <label>Pilih File Materi <span>(Maksimal 10 MB)</span></label>
    <div className="material-upload-area">
      <span className="material-upload-icon">⇧</span>
      <strong>Pilih file materi</strong>
      <p>Unggah dokumen, presentasi, atau video pembelajaran.</p>
      <input
        type="file"
        onChange={(e) => setMaterialFile(e.target.files?.[0] || null)}
        required
      />
      {materialFile && (
        <p className="material-selected-file">
          File dipilih: {materialFile.name}
        </p>
      )}
    </div>
  </div>

  <button
    type="submit"
    className="material-upload-button"
    disabled={materialLoading}
  >
    {materialLoading ? 'Mengunggah...' : '↑  Unggah Materi'}
  </button>
</form>

    <div className="material-list">
      <h2>Materi yang Sudah Diunggah</h2>

      {[2, 3, 4, 5, 6, 7].map((week) => {
        const weekMaterials = materials.filter(
          (item) => Number(item.week_id) === week
        );

        return (
          <div key={week} className="material-week">
            <h3>Minggu {week}</h3>

            {weekMaterials.length === 0 ? (
              <p>Belum ada materi.</p>
            ) : (
              weekMaterials.map((item) => (
                <div key={item.id} className="material-item">
                  <strong>{item.category}</strong>
                  <p>{item.title}</p>
                  <p>{item.description}</p>

<button
  type="button"
  onClick={() => handleOpenMaterial(item)}
>
  Lihat File
</button>

<button
  type="button"
  onClick={() => handleOpenMaterial(item)}
>
  Buka Materi
</button>

{profile?.role === 'admin' && (
  <button
    type="button"
    onClick={() => handleDeleteMaterial(item)}
    style={{
      marginLeft: 10,
      background: '#b94b4b',
      color: 'white',
      border: 'none',
      padding: '9px 16px',
      borderRadius: 8,
      cursor: 'pointer'
    }}
  >
    Hapus
  </button>
)}
                </div>
              ))
            )}
          </div>
        );
      })}
    </div>
  </div>
)}

          {activeMenu === 'Kelola Tugas' && (
  <div className="admin-dashboard">
    <div className="participant-hero">
      <div className="participant-hero-copy">
        <span className="participant-eyebrow">
          ADMINISTRATOR UKHUWAH.ID
        </span>
        <h1>Kelola Tugas Pembelajaran</h1>
        <p>Buat dan atur tugas peserta untuk setiap minggu.</p>
      </div>
    </div>


<form onSubmit={handleUploadTask} className="material-form">
  <div className="material-form-heading">
    <span className="material-form-eyebrow">
      PENGELOLAAN PEMBELAJARAN
    </span>
    <h2>Buat Tugas Baru</h2>
    <p>
      Tambahkan tugas mingguan sebagai aktivitas pembelajaran peserta UKHUWAH.ID.
    </p>
  </div>

  <div className="material-form-grid">
    <div className="material-form-group">
      <label>Minggu Pembelajaran</label>
      <select
        value={taskWeek}
        onChange={(e) => setTaskWeek(e.target.value)}
      >
        {[2, 3, 4, 5, 6, 7].map((week) => (
          <option key={week} value={week}>
            Minggu {week}
          </option>
        ))}
      </select>
    </div>

    <div className="material-form-group">
      <label>Batas Pengumpulan</label>
      <input
        type="date"
        value={taskDueDate}
        onChange={(e) => setTaskDueDate(e.target.value)}
        required
      />
    </div>
  </div>

  <div className="material-form-group">
    <label>Judul Tugas</label>
    <input
      type="text"
      value={taskTitle}
      onChange={(e) => setTaskTitle(e.target.value)}
      placeholder="Masukkan judul tugas"
      required
    />
  </div>

  <div className="material-form-group">
    <label>Instruksi Tugas</label>
    <textarea
      value={taskInstruction}
      onChange={(e) => setTaskInstruction(e.target.value)}
      placeholder="Tuliskan petunjuk pengerjaan tugas secara jelas..."
      rows="5"
      required
    />
  </div>

  <button
    type="submit"
    className="material-upload-button"
    disabled={taskLoading}
  >
    {taskLoading ? 'Menyimpan...' : '✓  Simpan Tugas'}
  </button>
</form>

    <div className="material-list">
      <h2>Tugas yang Sudah Dibuat</h2>

      {[2, 3, 4, 5, 6, 7].map((week) => {
        const weekTasks = tasks.filter(
          (item) => Number(item.week_id) === week
        );

        return (
          <div key={week} className="material-week">
            <h3>Minggu {week}</h3>

            {weekTasks.length === 0 ? (
              <p>Belum ada tugas.</p>
            ) : (
              weekTasks.map((item) => (
                <div key={item.id} className="material-item task-item">
                  <strong>{item.title}</strong>
                  <p>{item.instruction}</p>
                  <p>Batas pengumpulan: {item.due_date}</p>
                </div>
              ))
            )}
          </div>
        );
      })}
    </div>
  </div>
)}

          
{activeMenu === 'Kelola Kuis' && (
  <div className="admin-dashboard">
    <div className="participant-hero">
      <div className="participant-hero-copy">
        <span className="participant-eyebrow">
          ADMINISTRATOR UKHUWAH.ID
        </span>
        <h1>Kelola Kuis Pembelajaran</h1>
        <p>Buat dan atur kuis peserta untuk setiap minggu.</p>
      </div>
    </div>

    
<form onSubmit={handleSaveQuiz} className="material-form">
  <div className="material-form-heading">
    <span className="material-form-eyebrow">
      PENGELOLAAN PEMBELAJARAN
    </span>
    <h2>Buat Kuis Baru</h2>
    <p>
      Susun pertanyaan dan pilihan jawaban untuk mengukur pemahaman peserta.
    </p>
  </div>

  <div className="material-form-group">
    <label>Minggu Pembelajaran</label>
    <select
      value={quizWeek}
      onChange={(e) => setQuizWeek(e.target.value)}
    >
      {[2, 3, 4, 5, 6, 7].map((week) => (
        <option key={week} value={week}>
          Minggu {week}
        </option>
      ))}
    </select>
  </div>

  <div className="material-form-group">
    <label>Judul Kuis</label>
    <input
      type="text"
      value={quizTitle}
      onChange={(e) => setQuizTitle(e.target.value)}
      placeholder="Masukkan judul kuis"
      required
    />
  </div>

  {quizFormQuestions.map((item, index) => (
  <div className="material-form-group" key={index}>
    <h3>Pertanyaan {index + 1}</h3>

    <label>Pertanyaan</label>
    <textarea
      value={item.questions}
      onChange={(e) =>
        setQuizFormQuestions((prev) =>
          prev.map((q, i) =>
            i === index
              ? { ...q, questions: e.target.value }
              : q
          )
        )
      }
      placeholder={`Tuliskan pertanyaan ${index + 1}`}
      rows="3"
      required
    />

    <label>Pilihan Jawaban</label>
    {['A', 'B', 'C', 'D'].map((option) => (
      <input
        key={option}
        type="text"
        value={item.options[option]}
        onChange={(e) =>
          setQuizFormQuestions((prev) =>
            prev.map((q, i) =>
              i === index
                ? {
                    ...q,
                    options: {
                      ...q.options,
                      [option]: e.target.value
                    }
                  }
                : q
            )
          )
        }
        placeholder={`Jawaban ${option}`}
        required
      />
    ))}

    <label>Jawaban yang Benar</label>
    <select
      value={item.correct_answer}
      onChange={(e) =>
        setQuizFormQuestions((prev) =>
          prev.map((q, i) =>
            i === index
              ? { ...q, correct_answer: e.target.value }
              : q
          )
        )
      }
    >
      {['A', 'B', 'C', 'D'].map((option) => (
        <option key={option} value={option}>
          Jawaban {option}
        </option>
      ))}
    </select>
  </div>
))}

  <button
    type="submit"
    className="material-upload-button"
    disabled={quizLoading}
  >
    
    {quizLoading ? 'Menyimpan...' : '✓  Simpan Kuis'}
  </button>
</form>

    <div className="material-list">
      <h2>Kuis yang Sudah Dibuat</h2>

      {[2, 3, 4, 5, 6, 7].map((week) => {
        const weekQuizzes = quizzes.filter(
          (item) => Number(item.week_id) === week
        );

        return (
          <div key={week} className="material-week">
            <h3>Minggu {week}</h3>

            {weekQuizzes.length === 0 ? (
              <p>Belum ada kuis.</p>
            ) : (
              weekQuizzes.map((item) => (
               <div key={item.id} className="material-item task-item quiz-item">
  <div className="quiz-item-info">
    <span className="material-form-eyebrow">KUIS PEMBELAJARAN</span>
    <strong>{item.title}</strong>
  </div>
</div>
              ))
            )}
          </div>
        );
      })}
    </div>
  </div>
)}

          
{activeMenu === 'Pengumpulan Tugas Peserta' && (
  <div className="admin-dashboard">
    <div className="participant-hero">
      <div className="participant-hero-copy">
        <span className="participant-eyebrow">
          ADMINISTRATOR UKHUWAH.ID
        </span>
        <h1>Pengumpulan Tugas Peserta</h1>
        <p>
          Periksa jawaban dan dokumen tugas yang dikirim peserta.
        </p>
      </div>
    </div>

    <div className="material-list">
      <h2>Daftar Pengumpulan Tugas</h2>

      {submissionLoading ? (
        <p>Memuat data pengumpulan tugas...</p>
      ) : taskSubmissions.length === 0 ? (
        <p>Belum ada tugas yang dikumpulkan peserta.</p>
      ) : (
        taskSubmissions.map((item) => (
          <div key={item.id} className="material-item">
            <h3>
              {item.profiles?.full_name || 'Nama peserta belum tersedia'}
            </h3>

            <p>Username: {item.profiles?.username || '-'}</p>
            <p>NIM: {item.profiles?.nim || '-'}</p>
            <p>Program Studi: {item.profiles?.study_program || '-'}</p>

            <hr />

            <strong>
              {item.tasks?.title || 'Tugas tidak ditemukan'}
            </strong>

            <p>Minggu: {item.tasks?.week_id || '-'}</p>

            <p>
              Waktu pengumpulan:{' '}
              {item.submitted_at
                ? new Date(item.submitted_at).toLocaleString('id-ID')
                : '-'}
            </p>

            <p>Jawaban peserta:</p>
            <p>{item.answer_text || 'Tidak ada jawaban tertulis.'}</p>

            {item.file_url && (
              <p>
                <a
                  href={item.file_url}
                  target="_blank"
                  rel="noreferrer"
                >
                  Buka File Tugas
                </a>
              </p>
            )}

            <p>Status: {item.status || 'Menunggu pemeriksaan'}</p>
            <p>Umpan balik: {item.feedback || '-'}</p>
          </div>
        ))
      )}
    </div>
  </div>
)}

          
{activeMenu === 'Data Peserta' && (
  <div className="admin-dashboard">
    <div className="participant-hero">
      <div className="participant-hero-copy">
        <span className="participant-eyebrow">
          ADMINISTRATOR UKHUWAH.ID
        </span>
        <h1>Data Peserta</h1>
        <p>Informasi peserta yang terdaftar dalam program UKHUWAH.ID.</p>
      </div>
    </div>

    <div className="material-list">
      <h2>Daftar Peserta Terdaftar</h2>

      {participantLoading ? (
        <p>Memuat data peserta...</p>
      ) : participants.length === 0 ? (
        <p>Belum ada peserta terdaftar.</p>
      ) : (
        <div className="material-week">
          {participants.map((item, index) => (
            <div key={item.id} className="material-item">
              <h3>{index + 1}. {item.full_name || 'Nama belum diisi'}</h3>
              <p>Username: {item.username || '-'}</p>
              <p>NIM: {item.nim || '-'}</p>
              <p>Institusi: {item.institutions || '-'}</p>
              <p>Program Studi: {item.study_program || '-'}</p>
              <p>Angkatan: {item.angkatan || '-'}</p>
              <p>
                Tanggal Pendaftaran:{' '}
                {item.created_at
                  ? new Date(item.created_at).toLocaleDateString('id-ID')
                  : '-'}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  </div>
)}

          
{activeMenu === 'Evaluasi & Refleksi Peserta' && (
  <div className="admin-dashboard">
    <div className="participant-hero">
      <div className="participant-hero-copy">
        <span className="participant-eyebrow">
          ADMINISTRATOR UKHUWAH.ID
        </span>
        <h1>Evaluasi & Refleksi Peserta</h1>
        <p>
          Lihat hasil evaluasi pembelajaran dan refleksi
          diri seluruh peserta pada minggu ke-8.
        </p>
      </div>
    </div>

    <div className="material-list">
      <h2>Jawaban Peserta</h2>

      {week8Loading ? (
        <p>Memuat jawaban peserta...</p>
      ) : week8Responses.length === 0 ? (
        <p>Belum ada jawaban evaluasi atau refleksi.</p>
      ) : (
        <div className="material-week">
          {week8Responses.map((item) => (
            <div key={item.id} className="material-item">
              <h3>
                {item.participant?.full_name || 'Nama peserta tidak tersedia'}
              </h3>

              <p>
                Username: {item.participant?.username || '-'}
              </p>
              <p>
                NIM: {item.participant?.nim || '-'}
              </p>
              <p>
                Program Studi: {item.participant?.study_program || '-'}
              </p>

              <h4>
                {item.response_type === 'evaluasi'
                  ? 'Evaluasi Pembelajaran'
                  : 'Refleksi Diri'}
              </h4>

              <p style={{ whiteSpace: 'pre-wrap' }}>
                {item.response_text}
              </p>

              <small>
                Dikirim:{' '}
                {item.created_at
                  ? new Date(item.created_at).toLocaleString('id-ID')
                  : '-'}
              </small>
            </div>
          ))}
        </div>
      )}
    </div>
  </div>
)}

          
{activeMenu === 'Kelola Sertifikat' && (
  <div className="admin-dashboard">
    <div className="participant-hero">
      <div className="participant-hero-copy">
        <span className="participant-eyebrow">
          ADMINISTRATOR UKHUWAH.ID
        </span>
        <h1>Kelola Sertifikat</h1>
        <p>
          Unggah sertifikat resmi UKHUWAH.ID untuk
          diakses oleh seluruh peserta.
        </p>
      </div>
    </div>
  
<div className="certificate-admin-card">
  <div className="certificate-admin-header">
    <div className="certificate-icon">🏅</div>
    <div>
      <span className="certificate-eyebrow">UKHUWAH.ID • ADMINISTRATOR</span>
      <h2>Unggah Sertifikat Peserta</h2>
      <p>
        Bagikan apresiasi atas perjalanan belajar dan komitmen
        peserta dalam membangun lingkungan pertemanan yang positif.
      </p>
    </div>
  </div>

  <div className="certificate-upload-area">
    <div className="certificate-file-icon">PDF</div>
    <h3>Dokumen Sertifikat</h3>
    <p>
      Pilih satu file sertifikat dalam format PDF.
      File baru akan menggantikan sertifikat sebelumnya.
    </p>

    <form onSubmit={handleUploadCertificate}>
      <input
        type="file"
        accept="application/pdf,.pdf"
        onChange={(e) =>
          setCertificateFile(e.target.files?.[0] || null)
        }
      />

      {certificateFile && (
        <p className="certificate-selected-file">
          <span>✓</span> File dipilih: {certificateFile.name}
        </p>
      )}

      <button
        type="submit"
        disabled={certificateLoading || !certificateFile}
      >
        {certificateLoading
          ? 'Mengunggah...'
          : 'Unggah Sertifikat PDF'}
      </button>
    </form>

    <small>Format PDF · Maksimal 10 MB</small>
  </div>
</div>
  </div>
)}

{activeMenu === 'Beranda' && (
  <>
    <div className="participant-hero">
      <div className="participant-hero-copy">
        <span className="participant-eyebrow">
          KAMPANYE ANTI-BULLYING
        </span>
        <h1>
          Bersama Melawan Bullying,
          <br />
          Membangun Ukhuwah.
        </h1>
        <p>
          Karena kita semua berharga dan berhak merasa aman.
          Mari membangun lingkungan pertemanan yang positif.
        </p>
        <button
          className="participant-primary-button"
          onClick={() => setActiveMenu('Pembelajaran')}
        >
          Mulai Pembelajaran →
        </button>
      </div>
    </div>

    <section className="participant-guide">
  <div className="participant-guide-heading">
    <span className="participant-eyebrow">
      PANDUAN PESERTA
    </span>
    <h2>Mulai Perjalanan Belajarmu</h2>
    <p>
      Ikuti enam langkah berikut agar penggunaan
      platform UKHUWAH.ID lebih mudah dan terarah.
    </p>
  </div>

  <div className="participant-guide-grid">
    <div className="participant-guide-card">
      <span>01</span>
      <h3>Lengkapi Profil</h3>
      <p>Periksa identitas dan pastikan informasi profilmu sudah sesuai.</p>
    </div>

    <div className="participant-guide-card">
      <span>02</span>
      <h3>Pilih Pembelajaran</h3>
      <p>Masuk ke menu Pembelajaran dan ikuti materi sesuai urutan minggu.</p>
    </div>

    <div className="participant-guide-card">
      <span>03</span>
      <h3>Pelajari Materi</h3>
      <p>Baca dan pelajari seluruh materi yang tersedia pada setiap minggu.</p>
    </div>

    <div className="participant-guide-card">
      <span>04</span>
      <h3>Kumpulkan Tugas</h3>
      <p>Kerjakan dan kirimkan tugas sesuai petunjuk yang diberikan.</p>
    </div>

    <div className="participant-guide-card">
      <span>05</span>
      <h3>Kerjakan Kuis</h3>
      <p>Ikuti kuis setelah menyelesaikan tugas pada minggu terkait.</p>
    </div>

    <div className="participant-guide-card">
      <span>06</span>
      <h3>Pantau Progres</h3>
      <p>Lihat perkembangan dan penyelesaian pembelajaranmu melalui menu Progres.</p>
    </div>
  </div>
</section>
    
<div className="participant-values">
  {values.map((value) => (
    <div
      className="participant-value-card"
      key={value.title}
      style={{ background: value.color }}
    >
      <div className="participant-value-icon">{value.icon}</div>
      <h3>{value.title}</h3>
      <p>{value.desc}</p>
    </div>
  ))}
</div>

    
<section className="participant-guide-section">
  <div className="participant-guide-heading">
    <span className="eyebrow">PANDUAN PESERTA</span>
    <h2>Petunjuk Penggunaan UKHUWAH.ID</h2>
    <p>
      Ikuti setiap tahapan berikut agar kamu dapat mengikuti
      seluruh rangkaian pembelajaran UKHUWAH.ID dengan baik.
    </p>
  </div>

  <div className="participant-guide-grid">
    <article className="participant-guide-card">
      <span>01</span>
      <h3>Mulai dari Pengenalan</h3>
      <p>
        Mulailah dari Minggu 1, yaitu Pengenalan UKHUWAH.ID.
        Pada minggu ini, kamu akan mengenal platform, tujuan
        pembelajaran, serta aturan dan komitmen untuk membangun
        lingkungan pertemanan yang positif dan bebas dari bullying.
      </p>
    </article>

    <article className="participant-guide-card">
      <span>02</span>
      <h3>Pelajari Materi Pembelajaran</h3>
      <p>
        Lanjutkan ke Minggu 2 sampai Minggu 7 sesuai urutan tema.
        Pelajari seluruh materi yang tersedia, mulai dari mind
        mapping, qiraah ayat, qiraah hadis, PPT, video penjelasan
        materi, kisah inspiratif, video role playing, hingga studi kasus.
      </p>
    </article>

    <article className="participant-guide-card">
      <span>03</span>
      <h3>Kerjakan dan Kumpulkan Tugas</h3>
      <p>
        Pada Minggu 2 sampai Minggu 7, tugas tersedia di bagian
        Studi Kasus. Bacalah kasus dengan cermat, pahami
        permasalahannya, kerjakan tugas sesuai instruksi, kemudian
        kumpulkan jawaban melalui fitur Pengumpulan Tugas.
        Pastikan tugas berhasil terkirim.
      </p>
    </article>

    <article className="participant-guide-card">
      <span>04</span>
      <h3>Kerjakan Kuis</h3>
      <p>
        Setelah menyelesaikan dan mengumpulkan tugas, lanjutkan
        dengan mengerjakan kuis pada minggu yang sama. Jawablah
        seluruh pertanyaan berdasarkan materi yang telah dipelajari,
        kemudian kirimkan jawaban.
      </p>
    </article>

    <article className="participant-guide-card">
      <span>05</span>
      <h3>Isi Refleksi Diri</h3>
      <p>
        Pada Minggu 2 sampai Minggu 7, isi refleksi diri melalui
        menu Refleksi Diri. Jawablah pertanyaan berdasarkan
        pengalaman, pemahaman, dan perasaan setelah mengikuti
        pembelajaran pada setiap minggu secara jujur.
      </p>
    </article>

    <article className="participant-guide-card">
      <span>06</span>
      <h3>Ikuti Evaluasi dan Refleksi Akhir</h3>
      <p>
        Pada Minggu 8, ikuti tahapan khusus berupa evaluasi dan
        refleksi akhir. Kerjakan evaluasi sesuai petunjuk, kemudian
        sampaikan pemahaman, pengalaman, dan perubahan yang
        kamu peroleh setelah mengikuti seluruh pembelajaran.
      </p>
    </article>

    <article className="participant-guide-card">
      <span>07</span>
      <h3>Pantau Progres dan Akses Sertifikat</h3>
      <p>
        Gunakan menu Progres untuk memantau perkembangan
        pembelajaran. Setelah seluruh kegiatan Minggu 1 sampai
        Minggu 8 dan semua persyaratan penyelesaian terpenuhi,
        kamu dapat mengakses sertifikat melalui menu Sertifikat
        yang tersedia.
      </p>
    </article>
  </div>
</section>

<section className="ukhuwah-values-section">
  <div className="ukhuwah-section-heading">
    <span className="participant-eyebrow">LANDASAN KEBERSAMAAN</span>
    <h2>Nilai-Nilai Ukhuwah</h2>
    <p>
      Membangun persaudaraan melalui sikap saling mengenal,
      memahami, menolong, dan menjaga.
    </p>
  </div>

  <div className="ukhuwah-values-grid">
    <div className="ukhuwah-value-card">
      <div className="ukhuwah-value-symbol">✧</div>
      <h3>Ta'aruf</h3>
      <p>Saling mengenal dan membangun hubungan yang baik.</p>
    </div>

    <div className="ukhuwah-value-card">
      <div className="ukhuwah-value-symbol">❖</div>
      <h3>Tafahum</h3>
      <p>Saling memahami dan menghargai perbedaan.</p>
    </div>

    <div className="ukhuwah-value-card">
      <div className="ukhuwah-value-symbol">✦</div>
      <h3>Ta'awun</h3>
      <p>Saling membantu dan mendukung dalam kebaikan.</p>
    </div>

    <div className="ukhuwah-value-card">
      <div className="ukhuwah-value-symbol">❋</div>
      <h3>Takaful</h3>
      <p>Saling menjaga, melindungi, dan peduli satu sama lain.</p>
    </div>
  </div>
</section>

<section className="ukhuwah-material-section">
  <div className="ukhuwah-material-content">
    <span className="participant-eyebrow">RUANG PENGETAHUAN</span>
    <h2>Mengenal Lebih Dekat Makna Ukhuwah</h2>
    <p>
      Ukhuwah bukan sekadar hubungan pertemanan,
      tetapi ikatan persaudaraan yang tumbuh melalui
      kepedulian, kasih sayang, dan saling menghormati.
    </p>
    <div className="ukhuwah-material-note">
      Bersama membangun lingkungan yang aman,
      nyaman, dan bebas dari perundungan.
    </div>
  </div>
  <div className="ukhuwah-material-decoration">❋</div>
</section>


    <div className="participant-message">
      <strong>💚 Pesan untuk kita semua</strong>
      <p>
        Tidak harus menjadi orang paling kuat untuk melindungi
        seseorang. Cukup berani peduli dan tidak membiarkan
        perundungan terjadi.
      </p>
    </div>
  </>
)}

 
{activeMenu === 'Petunjuk Penggunaan' && (
  <div className="participant-guide-section">
    <div className="participant-guide-heading">
      <span className="participant-eyebrow">
        PANDUAN PESERTA UKHUWAH.ID
      </span>
      <h2>Petunjuk Penggunaan</h2>
      <p>
        Ikuti panduan berikut agar perjalanan belajarmu
        selama delapan minggu berjalan dengan baik.
      </p>
    </div>

    <div className="participant-guide-grid">
      <div className="participant-guide-card">
        <h3>01. Mulai dari Pengenalan</h3>
        <p>
          Awali perjalanan pada Minggu 1 dengan mengenal
          platform UKHUWAH.ID, tujuan pembelajaran,
          aturan, dan komitmen membangun pertemanan positif.
        </p>
      </div>

      <div className="participant-guide-card">
        <h3>02. Pelajari Materi Pembelajaran</h3>
        <p>
          Pada Minggu 2–7, pelajari materi secara berurutan:
          mind mapping, qiraah ayat, qiraah hadis, PPT,
          video penjelasan materi, kisah inspiratif,
          video role playing, dan studi kasus.
        </p>
      </div>

      <div className="participant-guide-card">
        <h3>03. Kerjakan dan Kumpulkan Tugas</h3>
        <p>
          Baca studi kasus, pahami permasalahannya,
          ikuti instruksi tugas, kemudian kumpulkan
          jawaban melalui menu Pengumpulan Tugas.
        </p>
      </div>

      <div className="participant-guide-card">
        <h3>04. Kerjakan Kuis</h3>
        <p>
          Setelah menyelesaikan dan mengumpulkan tugas
          pada minggu yang sama, kerjakan kuis untuk
          mengukur pemahamanmu terhadap materi.
        </p>
      </div>

      <div className="participant-guide-card">
        <h3>05. Isi Refleksi Diri</h3>
        <p>
          Pada Minggu 2–7, tuliskan refleksi secara jujur
          mengenai pengalaman, pemahaman, dan hal yang
          kamu pelajari setiap minggu.
        </p>
      </div>

      <div className="participant-guide-card">
        <h3>06. Evaluasi dan Refleksi Akhir</h3>
        <p>
          Pada Minggu 8, ikuti kegiatan evaluasi dan
          refleksi akhir sebagai penutup rangkaian
          pembelajaran UKHUWAH.ID.
        </p>
      </div>

      <div className="participant-guide-card">
        <h3>07. Pantau Progres dan Sertifikat</h3>
        <p>
          Pantau perkembangan belajarmu melalui menu Progres.
          Selesaikan seluruh persyaratan Minggu 1–8
          untuk memenuhi ketentuan akses sertifikat.
        </p>
      </div>
    </div>
  </div>
)}
        
{activeMenu === 'Pembelajaran' && (
  <>
    <div className="learning-hero">
      <div className="learning-hero-content">
        <span className="learning-eyebrow">
          ✦ RUANG BELAJAR UKHUWAH.ID
        </span>
        <h1>
          Bertumbuh Bersama,
          <br />
          Membangun Ukhuwah
        </h1>
        <p>
          Perjalanan delapan minggu untuk membangun
          pertemanan yang positif, saling menghargai,
          dan menciptakan lingkungan bebas bullying.
        </p>
        <div className="learning-hero-tags">
          <span>✦ 8 Minggu Pembelajaran</span>
          <span>✦ Belajar Bersama</span>
        </div>
      </div>
      <div className="learning-hero-decoration">
        <span>UKHUWAH</span>
        <strong>∞</strong>
        <small>Peduli • Menghargai • Melindungi</small>
      </div>
    </div>

    <div className="learning-overview">
      <div>
        <span className="learning-overview-icon">📚</span>
        <div>
          <strong>8 Minggu</strong>
          <small>Perjalanan belajar</small>
        </div>
      </div>
      <div>
        <span className="learning-overview-icon">🌱</span>
        <div>
          <strong>Belajar Bertahap</strong>
          <small>Materi setiap minggu</small>
        </div>
      </div>
      <div>
        <span className="learning-overview-icon">🤝</span>
        <div>
          <strong>Nilai Ukhuwah</strong>
          <small>Tumbuh bersama</small>
        </div>
      </div>
    </div>

    <div className="participant-learning-heading">
      <div>
        <span className="learning-section-label">
          JELAJAHI PERJALANANMU
        </span>
        <h2>Jelajahi Materi Pembelajaran</h2>
        <small>
          Pilih salah satu minggu untuk melihat materi
          dan memulai pembelajaran.
        </small>
      </div>
      <span className="learning-week-count">8 MINGGU</span>
    </div>

    <div className="participant-weeks learning-weeks-modern">
      {weeks.map((week, index) => {
        const progress = learningProgress.find(
          item => Number(item.week_id) === index + 1
        );
        const completed = Boolean(progress?.week_completed);

        const colors = [
          'sage',
          'emerald',
          'gold',
          'teal',
          'olive',
          'mint',
          'forest',
          'champagne'
        ];

        return (
          <button
            className={`participant-week-card learning-card-${colors[index]}`}
            key={index}
            onClick={() => {
              setSelectedWeek(index + 1);
              setActiveMenu('Detail Minggu');
            }}
          >
            <div className="learning-card-top">
              <span className="participant-week-icon">
                {weekIcons[index]}
              </span>
            </div>

            <div className="participant-week-info">
              <small>MINGGU {index + 1}</small>
              <h3>{week}</h3>
              <span className="learning-card-status">
                {completed ? '✓ Minggu selesai' : 'Materi pembelajaran'}
              </span>
            </div>

            <div className="learning-card-bottom">
              <span>
                {completed ? 'Sudah dipelajari' : 'Jelajahi materi'}
              </span>
              <span className="learning-arrow">↗</span>
            </div>
            <span className="learning-card-decoration">
  {weekDecorations[index]}
</span>
          </button>
        );
      })}
    </div>
  </>
)}

          
{activeMenu === 'Detail Minggu' && (
  <div className={`participant-section-card ${selectedWeek === 1 ? 'week-one-detail' : ''}`}>
    <button
      onClick={() => setActiveMenu('Pembelajaran')}
      className="participant-primary-button"
    >
      ← Kembali
    </button>

<div className="week-detail-heading">
  <div className="week-detail-title">
    <div className="week-detail-icon">
      {weekIcons[selectedWeek - 1]}
    </div>

    <div>
      <h1>Minggu {selectedWeek}</h1>
      <h2>{weeks[selectedWeek - 1]}</h2>
    </div>
  </div>
</div>

    {selectedWeek === 1 ? (
  <div className="week-one-introduction">
    <h2>Selamat Datang di UKHUWAH.ID!</h2>
    <p>
      UKHUWAH.ID merupakan platform pembelajaran digital
      yang hadir sebagai ruang edukasi untuk membangun
      lingkungan pertemanan yang positif, aman, peduli,
      dan saling menghargai.
    </p>

    <h3>1. Mengapa UKHUWAH.ID Hadir?</h3>
    <p>
      Setiap orang berhak merasa diterima, dihargai,
      dan diperlakukan dengan baik. Namun, perilaku
      seperti mengejek, merendahkan, mengucilkan,
      dan bullying masih dapat terjadi di lingkungan
      sekitar. Melalui UKHUWAH.ID, kita belajar
      membangun hubungan yang sehat dan bebas bullying.
    </p>

    <h3>2. Nilai-Nilai Ukhuwah</h3>
    <ul>
      <li><strong>Ta'awun:</strong> Saling membantu dalam kebaikan.</li>
      <li><strong>Rahmah:</strong> Menumbuhkan kasih sayang dan kepedulian.</li>
      <li><strong>Tasamuh:</strong> Menghargai perbedaan.</li>
      <li><strong>Takaful:</strong> Saling menjaga dan memperhatikan.</li>
      <li><strong>Ishlah:</strong> Mengupayakan perdamaian.</li>
    </ul>

    <h3>3. Hubungan Ukhuwah dengan Pencegahan Bullying</h3>
    <p>
      Nilai ukhuwah mengajarkan kita untuk tidak saling
      menyakiti, merendahkan, atau mengucilkan.
      Sebaliknya, kita perlu membangun persaudaraan
      melalui perkataan baik, kepedulian, dan tindakan
      yang melindungi.
    </p>

    <h3>4. Apa yang Akan Dipelajari?</h3>
    <p>
      Program UKHUWAH.ID berlangsung selama delapan
      minggu, mulai dari pengenalan bullying, memahami
      penyebab dan dampaknya, mencegah bullying,
      hingga evaluasi dan refleksi.
    </p>

    <h3>5. Komitmen Bersama</h3>
    <p>
      Mari menjaga sikap, perkataan, dan tindakan,
      serta membangun lingkungan yang penuh kasih
      sayang dan saling menghormati.
    </p>

    <p><strong>
      UKHUWAH.ID — Peduli dalam tindakan, menghargai
      dalam perkataan, melindungi dalam kebersamaan.
    </strong></p>
  </div>
) : (
  <p>Pelajari materi berikut secara berurutan.</p>
)}

    <div className="materials-list">
      {materials
        .filter(item => Number(item.week_id) === selectedWeek)
        .sort((a, b) => {
          const order = [
            'Mind Mapping',
            'Qiraah Ayat',
            'Qiraah Hadis',
            'PPT',
            'Video Penjelasan Materi',
            'Kisah Inspiratif',
            'Video Role Playing',
            'Studi Kasus'
          ];

          return order.indexOf(a.category) - order.indexOf(b.category);
        })
        .map((item, index) => (
          <div
            key={item.id}
            className="material-card"
            style={{
              marginTop: 20,
              padding: 20,
              border: '1px solid #dce8dc',
              borderRadius: 14
            }}
          >
           <h3 className="material-category-label">
  {item.category?.toUpperCase()}
</h3>

<h2>{item.title}</h2>

{item.description && <p>{item.description}</p>}

{item.file_url && (
  <button
    type="button"
    onClick={(e) => {
      e.preventDefault();
      e.stopPropagation();
      handleOpenMaterial(item);
    }}
    className="participant-primary-button"
    style={{
      marginTop: 12,
      whiteSpace: 'nowrap',
      minWidth: 150
    }}
  >
    Buka Materi →
  </button>
)}
            {profile?.role === 'admin' && (
  <button
    type="button"
    onClick={() => handleDeleteMaterial(item)}
    style={{
      marginTop: 12,
      background: '#b94b4b',
      color: 'white',
      border: 'none',
      padding: '9px 16px',
      borderRadius: 8,
      cursor: 'pointer'
    }}
  >
    Hapus
  </button>
)}
          </div>
        ))}
    </div>

   {selectedWeek !== 1 && materials.filter(
  item => Number(item.week_id) === selectedWeek
).length === 0 && (
      <p>Belum ada materi untuk minggu ini.</p>
    )}

    
{selectedWeek === 8 && (
  <div className="reflection-form-card" style={{ marginTop: 28 }}>
    <div className="reflection-questions">
      <h3>✨ Evaluasi Pembelajaran Minggu 2–7</h3>
      <p>
        Evaluasilah materi, kegiatan, dan pengalaman belajarmu
        selama mengikuti pembelajaran Minggu 2 sampai Minggu 7.
      </p>
    </div>

    <div className="reflection-answer">
      <label>Jawaban Evaluasi Pembelajaran</label>
      <textarea
        value={week8Evaluation}
        onChange={(e) => setWeek8Evaluation(e.target.value)}
        placeholder="Tuliskan evaluasi pembelajaranmu..."
        rows={6}
      />
    </div>

    <div className="reflection-questions">
      <h3>💭 Refleksi Diri</h3>
      <p>
        Tuliskan perubahan pemahaman, pengalaman, dan
        komitmenmu untuk membangun pertemanan yang positif.
      </p>
    </div>

    <div className="reflection-answer">
      <label>Jawaban Refleksi Diri</label>
      <textarea
        value={week8Reflection}
        onChange={(e) => setWeek8Reflection(e.target.value)}
        placeholder="Tuliskan refleksi dan komitmenmu..."
        rows={6}
      />
    </div>

    <div className="reflection-submit-area">
      <button
        type="button"
        className="reflection-submit-button"
        onClick={handleSaveWeek8Responses}
        disabled={week8Saving}
      >
        {week8Saving
          ? 'Menyimpan...'
          : '💾 Simpan Evaluasi dan Refleksi'}
      </button>
    </div>
  </div>
)}

    {profile?.role !== 'admin' && (
  <button
    type="button"
    className="participant-primary-button"
    style={{ marginTop: 24 }}
    disabled={learningProgress.some(
      item =>
        Number(item.week_id) === selectedWeek &&
        item.week_completed === true
    )}
    onClick={async () => {
      await updateLearningProgress(selectedWeek, {
        week_completed: true
      });
    }}
  >
    {learningProgress.some(
      item =>
        Number(item.week_id) === selectedWeek &&
        item.week_completed === true
    )
      ? '✓ Minggu Selesai'
      : 'Tandai Minggu Selesai'}
  </button>
)}
  </div>
)}

        {previewMaterial && (
  <div
    style={{
      marginTop: 24,
      padding: 20,
      background: '#f0f6ef',
      border: '1px solid #dce8dc',
      borderRadius: 16
    }}
  >
    <h2>{previewMaterial.title}</h2>
    <p>{previewMaterial.description}</p>

{profile?.role !== 'admin' && (
  <button
  type="button"
  onClick={async () => {
    const userId = session?.user?.id;

    if (!userId || !previewMaterial) return;

    const { error } = await supabase
      .from('material_completions')
      .upsert(
        {
          user_id: userId,
          material_id: previewMaterial.id,
          week_id: Number(previewMaterial.week_id)
        },
        {
          onConflict: 'user_id,material_id',
          ignoreDuplicates: true
        }
      );

    if (error) {
      console.error(error);
      alert('Materi gagal ditandai selesai.');
      return;
    }

    await loadMaterialCompletions();

    setPreviewMaterial(null);
    setPreviewUrl('');
  }}
>
  Tandai Materi Selesai
</button>
  )}
{previewUrl && (
  <>
    {/\.(png|jpg|jpeg|gif|webp)$/i.test(previewMaterial.file_url) ? (
      <img
        src={previewUrl}
        alt={previewMaterial.title}
        style={{
          width: '100%',
          maxHeight: 600,
          objectFit: 'contain',
          borderRadius: 12,
          background: 'white'
        }}
      />
    ) : /\.(pdf)$/i.test(previewMaterial.file_url) ? (
      <iframe
        src={previewUrl}
        title={previewMaterial.title}
        width="100%"
        height="600"
        style={{
          border: 'none',
          borderRadius: 12,
          background: 'white'
        }}
      />
    ) : /\.(mp4|webm|ogg)$/i.test(previewMaterial.file_url) ? (
      <video
        src={previewUrl}
        controls
        style={{ width: '100%', maxHeight: 600 }}
      />
    ) : (
      <a
        href={previewUrl}
        target="_blank"
        rel="noopener noreferrer"
      >
        Buka atau unduh file materi
      </a>
          )}
  </>
)}
  </div>
)}
        

{activeMenu === 'Perpustakaan Materi' && (
  <div className="material-page">
    <div className="material-hero">
      <div className="material-hero-icon">📚</div>
      <div>
        <span className="material-eyebrow">
          RUANG BELAJAR UKHUWAH.ID
        </span>
        <h1>Perpustakaan Materi</h1>
        <p>
          Kumpulan materi pembelajaran untuk menambah wawasan,
          membangun kepedulian, dan memperkuat ukhuwah.
        </p>
      </div>
    </div>

    <div className="material-library-content">
      {[2, 3, 4, 5, 6, 7].map((week) => {
        const categoryOrder = [
          'Mind Mapping',
          'Qiraah Ayat',
          'Qiraah Hadis',
          'PPT',
          'Video Penjelasan Materi',
          'Kisah Inspiratif',
          'Video Role Playing',
          'Studi Kasus'
        ];

        const weekMaterials = materials
          .filter((item) => Number(item.week_id) === week)
          .sort(
            (a, b) =>
              categoryOrder.indexOf(a.category) -
              categoryOrder.indexOf(b.category)
          );

        return (
          <div key={week} className="material-week">
            <div className="material-week-heading">
              <span className="material-week-icon">📖</span>
              <div>
                <h2>Minggu {week}</h2>
                <p>Materi pembelajaran minggu {week}</p>
              </div>
            </div>

            {weekMaterials.length === 0 ? (
              <p className="material-empty">
                Belum ada materi yang diunggah.
              </p>
            ) : (
              <div className="material-list">
                {weekMaterials.map((item) => (
                  <div key={item.id} className="material-item">
                    <div className="material-item-info">
                      <span className="material-category">
                        {item.category}
                      </span>
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                    </div>

                    <div className="material-item-actions">
                      <button
                        type="button"
                        className="material-open-button"
                        onClick={() => handleOpenMaterial(item)}
                      >
                        Buka Materi
                      </button>

                      {profile?.role === 'admin' && (
                        <button
                          type="button"
                          className="material-delete-button"
                          onClick={() => handleDeleteMaterial(item)}
                        >
                          Hapus
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        );
      })}
    </div>
  </div>
)}


{activeMenu === 'Pengumpulan Tugas' && (
  <div className="task-page">

    <div className="task-hero">
      <div className="task-hero-icon">📝</div>
      <div>
        <span className="task-eyebrow">RUANG KARYA UKHUWAH.ID</span>
        <h1>Pengumpulan Tugas</h1>
        <p>
          Tuangkan pemahaman dan hasil belajarmu melalui
          tugas mingguan. Setiap langkah adalah proses bertumbuh.
        </p>
      </div>
    </div>

    <div className="task-form-card">
      <div className="task-form-heading">
        <span className="task-heading-icon">✦</span>
        <div>
          <h2>Kirim Hasil Pembelajaran</h2>
          <p>Lengkapi bagian berikut sebelum mengirim tugas.</p>
        </div>
      </div>

      <div className="form-group task-field">
        <label>01. Pilih Tugas</label>
        <select
          value={selectedTask}
          onChange={e => setSelectedTask(e.target.value)}
        >
          <option value="">-- Pilih tugas --</option>
          {tasks.filter(task => task.is_active).map(task => (
            <option key={task.id} value={task.id}>
              Minggu {task.week_id} - {task.title}
            </option>
          ))}
        </select>
      </div>

      <div className="form-group task-field">
        <label>02. Jawaban Tugas</label>
        <textarea
          value={taskAnswer}
          onChange={e => setTaskAnswer(e.target.value)}
          placeholder="Tuliskan jawaban dan hasil pemikiranmu di sini..."
          rows="7"
        />
      </div>

      <div className="form-group task-field">
        <label>03. Unggah Berkas</label>
        <div className="task-upload-area">
          <div className="task-upload-icon">📎</div>
          <div className="task-upload-text">
            <strong>Pilih berkas tugasmu</strong>
            <span>Format berkas mengikuti ketentuan sistem. Maksimal 10 MB.</span>
          </div>
          <input
            type="file"
            onChange={e => setTaskFile(e.target.files?.[0] || null)}
          />
          {taskFile && (
            <div className="task-file-selected">
              <span>✓</span> {taskFile.name}
            </div>
          )}
        </div>
      </div>

      <div className="task-submit-area">
        <p>Pastikan jawaban atau berkas tugas sudah benar sebelum dikirim.</p>
        <button
          type="button"
          className="task-submit-button"
          onClick={handleSubmitParticipantTask}
          disabled={taskSubmitting}
        >
          {taskSubmitting ? 'Mengirim...' : '📤 Kirim Tugas'}
        </button>
      </div>
    </div>

  </div>
)}

   
{activeMenu === 'Kuis' && (
  <div className="task-page">

    <div className="task-hero">
      <div className="task-hero-icon">✦</div>
      <div>
        <span className="task-eyebrow">RUANG EVALUASI UKHUWAH.ID</span>
        <h1>Kuis Pembelajaran</h1>
        <p>
          Uji pemahamanmu melalui kuis mingguan.
          Jawablah setiap pertanyaan dengan teliti.
        </p>
      </div>
    </div>

    <div className="task-form-card">
      <div className="task-form-heading">
        <span className="task-heading-icon">✦</span>
        <div>
          <h2>Kuis Mingguan</h2>
          <p>Pilih kuis sesuai minggu pembelajaran.</p>
        </div>
      </div>

      { [2, 3, 4, 5, 6, 7].map((week) => {
        const weekQuizzes = quizzes.filter(
          quiz => Number(quiz.week_id) === week
        );

        return (
          <div className="form-group task-field" key={week}>
            <label>Minggu {week}</label>

            {weekQuizzes.length === 0 ? (
              <p>Kuis belum tersedia.</p>
            ) : (
              weekQuizzes.map(quiz => (
                <div key={quiz.id} className="material-item task-item">
                  <strong>{quiz.title}</strong>
                  <button
                    type="button"
                    className="task-submit-button"
                    onClick={() => loadQuizQuestions(quiz.id)}
                  >
                    {selectedQuiz === quiz.id
                      ? 'Kuis Dipilih'
                      : 'Mulai Kuis'}
                  </button>
                </div>
              ))
            )}
          </div>
        );
      })}

     {selectedQuiz && (
  <div className="quiz-question-area">


          {quizQuestions.map((question, index) => (
            <div className="form-group task-field" key={question.id}>
              <label>
                {index + 1}. {question.questions}
              </label>

              {['A', 'B', 'C', 'D'].map(option => (
                <label key={option}>
                  <input
                    type="radio"
                    name={`question-${question.id}`}
                    value={option}
                    checked={quizAnswers[question.id] === option}
                    onChange={() =>
                      setQuizAnswers(prev => ({
                        ...prev,
                        [question.id]: option
                      }))
                    }
                  />
                  {option}. {question.options?.[option]}
                </label>
              ))}
            </div>
          ))}

          {/* ===== TEMPEL TOMBOL DI SINI ===== */}
          {quizResult ? (
            <div className="quiz-result">
              <h2>Hasil Kuis</h2>
              <p>Nilaimu: {quizResult.score}</p>
              <p>
                Jawaban benar: {quizResult.correctCount} dari {quizResult.total}
              </p>
            </div>
          ) : (
            <button
              type="button"
              className="task-submit-button"
              onClick={handleSubmitQuiz}
              disabled={quizSubmitting || quizQuestions.length !== 2}
            >
              {quizSubmitting ? 'Mengirim...' : 'Kirim Jawaban'}
            </button>
          )}

        </div>
      )}
    </div>
  </div>
)}

      
{activeMenu === 'Refleksi Diri' && (
  <div className="reflection-page">
    <div className="reflection-hero">
      <div className="reflection-hero-icon">💭</div>
      <div>
        <span className="reflection-eyebrow">
          RUANG INTROSPEKSI DIRI
        </span>
        <h1>Refleksi Diri</h1>
        <p>
          Luangkan waktu untuk memahami pengalaman,
          mengambil pelajaran, dan menumbuhkan kepedulian.
        </p>
      </div>
    </div>

    <div className="reflection-form-card">
      <div className="reflection-section-heading">
        <span>📝</span>
        <div>
          <h2>Jurnal Refleksi Mingguan</h2>
          <p>Ceritakan pemahaman dan pengalamanmu setelah belajar.</p>
        </div>
      </div>

      <div className="reflection-field">
        <label>Pilih Minggu Pembelajaran</label>
        <select
          value={reflectionWeek}
          onChange={(e) => {
            const week = Number(e.target.value);
            setReflectionWeek(week);
            const saved = savedReflections.find(
              (item) => Number(item.week_id) === week
            );
            setReflectionText(saved?.reflection_text || '');
          }}
        >
          <option value={2}>Minggu 2 - Apa Itu Bullying?</option>
          <option value={3}>Minggu 3 - Mengapa Terjadi Bullying?</option>
          <option value={4}>Minggu 4 - Mengapa Menjadi Pembully?</option>
          <option value={5}>Minggu 5 - Apa Bahaya Bullying?</option>
          <option value={6}>Minggu 6 - Cara Mencegah Bullying!</option>
          <option value={7}>Minggu 7 - Ayo Bangkit dari Bullying!</option>
          <option value={8}>Minggu 8 - Evaluasi dan Refleksi</option>
        </select>
      </div>
      
 {reflectionWeek !== 8 && (
  <>
      <div className="reflection-questions">
        <h3>✨ Pertanyaan Refleksi</h3>
        {({
          2: [
            'Apa pemahaman baru yang kamu peroleh tentang bullying?',
            'Mengapa perilaku yang dianggap bercanda bisa menyakiti orang lain?',
            'Apa yang akan kamu lakukan agar tidak melakukan bullying?'
          ],
          3: [
            'Menurutmu, faktor apa saja yang dapat menyebabkan bullying?',
            'Bagaimana lingkungan pertemanan memengaruhi perilaku seseorang?',
            'Apa yang bisa kita lakukan untuk menciptakan lingkungan positif?'
          ],
          4: [
            'Mengapa seseorang bisa melakukan bullying kepada orang lain?',
            'Mengapa penting memahami perasaan orang yang menjadi sasaran bullying?',
            'Bagaimana cara mengubah perilaku yang menyakiti orang lain?'
          ],
          5: [
            'Apa dampak bullying bagi orang yang mengalaminya?',
            'Mengapa kita tidak boleh menganggap bullying sebagai hal sepele?',
            'Bagaimana cara memberikan dukungan kepada teman?'
          ],
          6: [
            'Apa tindakan sederhana yang bisa kamu lakukan untuk mencegah bullying?',
            'Bagaimana cara menegur teman dengan santun ketika ia melakukan bullying?',
            'Apa peran kita dalam membangun pertemanan yang saling menghargai?'
          ],
          7: [
            'Apa pelajaran terpenting yang kamu peroleh dari pembelajaran ini?',
            'Bagaimana cara mendukung teman yang pernah mengalami bullying?',
            'Komitmen apa yang ingin kamu terapkan setelah mengikuti program ini?'
          ]
        }[reflectionWeek] || []).map((question, index) => (
          <div className="reflection-question" key={index}>
            <span>{index + 1}</span>
            <p>{question}</p>
          </div>
        ))}
      </div>

      <div className="reflection-answer">
        <label>Tuliskan Refleksimu</label>
        <p>
          Tidak ada jawaban benar atau salah. Tuliskan pemikiran
          dan pelajaran yang kamu peroleh dengan jujur.
        </p>
        <textarea
          value={reflectionText}
          onChange={(e) => setReflectionText(e.target.value)}
          placeholder="Tuliskan refleksi dan pengalamanmu di sini..."
          rows={8}
        />
      </div>

      <div className="reflection-submit-area">
        <button
          type="button"
          className="reflection-submit-button"
          onClick={handleSaveReflection}
          disabled={reflectionLoading}
        >
                    {reflectionLoading ? 'Menyimpan...' : '💾 Simpan Refleksi'}
        </button>
      </div>
  </>
)}

{reflectionWeek === 8 && (
  <>
      <div className="reflection-questions">
      <h3>✨ Evaluasi Pembelajaran Minggu 2–7</h3>
      <p>
        Evaluasilah materi, kegiatan, dan pengalaman belajarmu selama Minggu 2 sampai Minggu 7.
      </p>
    </div>

    <div className="reflection-answer">
      <label>Jawaban Evaluasi Pembelajaran</label>
      <textarea
        value={week8Evaluation}
        onChange={(e) => setWeek8Evaluation(e.target.value)}
        placeholder="Tuliskan hasil evaluasi pembelajaranmu..."
        rows={6}
      />
    </div>

    <div className="reflection-questions">
      <h3>💭 Refleksi Diri</h3>
      <p>
        Tuliskan perubahan pemahaman, pengalaman, dan komitmenmu untuk membangun pertemanan yang positif.
      </p>
    </div>

    <div className="reflection-answer">
      <label>Jawaban Refleksi Diri</label>
      <textarea
        value={week8Reflection}
        onChange={(e) => setWeek8Reflection(e.target.value)}
        placeholder="Tuliskan refleksi dan komitmenmu..."
        rows={6}
      />
    </div>

    <div className="reflection-submit-area">
      <button
        type="button"
        className="reflection-submit-button"
        onClick={handleSaveWeek8Responses}
        disabled={week8Saving}
      >
                {week8Saving ? 'Menyimpan...' : '💾 Simpan Evaluasi dan Refleksi'}
           </button>
          </div>
  </>
)}
</div>
</div>
)}

{activeMenu === 'Progres' && (
  <div className="progress-page">
    <div className="progress-hero">
      <div className="progress-hero-icon">📊</div>
      <div>
        <span className="progress-eyebrow">
          PERJALANAN BELAJAR UKHUWAH.ID
        </span>
        <h1>Progres Pembelajaran</h1>
        <p>
          Pantau perjalanan belajarmu selama 8 minggu.
          Setiap langkah adalah bagian dari pertumbuhan diri.
        </p>
      </div>
    </div>

    <div className="progress-content">
      <div className="progress-heading">
        <h2>Perkembangan Mingguan</h2>
        <p>Lihat status penyelesaian setiap minggu pembelajaranmu.</p>
      </div>

      {progressLoading ? (
        <p className="progress-loading">Memuat progres...</p>
      ) : (
        <div className="progress-week-list">
          {[
            'Pengenalan',
            'Apa Itu Bullying?',
            'Mengapa Terjadi Bullying?',
            'Mengapa Menjadi Pembully?',
            'Apa Bahaya Bullying?',
            'Cara Mencegah Bullying!',
            'Ayo Bangkit dari Bullying!',
            'Evaluasi dan Refleksi'
          ].map((title, index) => {
            const week = index + 1;
            const progress = learningProgress.find(
              item => Number(item.week_id) === week
            );

            const completed = Boolean(progress?.week_completed);

            return (
              <div
                key={week}
                className={`progress-week-card ${
                  completed ? 'is-completed' : ''
                }`}
              >
                <div className="progress-week-number">
                  {String(week).padStart(2, '0')}
                </div>

                <div className="progress-week-info">
                  <span className="progress-week-label">
                    MINGGU {week}
                  </span>
                  <h3>{title}</h3>
                  <span
                    className={`progress-status ${
                      completed ? 'status-completed' : 'status-pending'
                    }`}
                  >
                    {completed ? '✓ Minggu selesai' : '◷ Belum selesai'}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  </div>
)}

          
{activeMenu === 'Sertifikat' && (
  <div className="admin-dashboard certificate-page">
    <div className="participant-hero certificate-hero">
      <div className="participant-hero-copy">
        <span className="participant-eyebrow">
          APRESIASI PERJALANAN BELAJAR
        </span>
        <h1>Sertifikat Peserta</h1>
        <p>
          Setiap proses belajar adalah langkah menuju
          lingkungan kampus yang lebih peduli dan menghargai.
        </p>
      </div>
    </div>

    <div className="certificate-card">
      <div className="certificate-icon">🏅</div>

      <span className="certificate-label">
        PENGHARGAAN PESERTA
      </span>

      <h2>Sertifikat UKHUWAH.ID</h2>

      <p>
        Sertifikat sebagai bukti penyelesaian pembelajaran
        dan perjalanan membangun lingkungan pertemanan
        yang positif, aman, dan saling menghargai.
      </p>

      <button
        type="button"
        className="certificate-button"
        onClick={handleLoadCertificate}
        disabled={certificateLoading}
      >
        {certificateLoading
          ? 'Memuat sertifikat...'
          : '✦  Lihat Sertifikat'}
      </button>

      {certificateUrl && (
        <a
          className="certificate-download"
          href={certificateUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          Buka / Unduh Sertifikat PDF
        </a>
      )}

      <div className="certificate-note">
        <span>✧</span>
        Terus tumbuh, peduli, dan sebarkan kebaikan.
      </div>
    </div>
  </div>
)}
          
{activeMenu === 'Profil' && (
  <div className="profile-page">
    <div className="profile-hero">
      <div className="profile-hero-icon">👤</div>
      <div>
        <span className="profile-eyebrow">
          IDENTITAS PESERTA UKHUWAH.ID
        </span>
        <h1>Profil Peserta</h1>
        <p>
          Kenali identitas dan informasi akunmu
          dalam perjalanan belajar bersama UKHUWAH.ID.
        </p>
      </div>
    </div>

    <div className="profile-card">
      <div className="profile-card-heading">
        <span className="profile-avatar">👤</span>
        <div>
          <h2>{participantName || 'Peserta UKHUWAH.ID'}</h2>
          <p>Peserta Program UKHUWAH.ID</p>
        </div>
      </div>

      <div className="profile-divider"></div>

      <div className="profile-information">
        <div className="profile-info-item">
          <span className="profile-info-icon">🪪</span>
          <div>
            <label>Nama Lengkap</label>
            <p>{participantName || '-'}</p>
          </div>
        </div>

        <div className="profile-info-item">
          <span className="profile-info-icon">🎓</span>
          <div>
            <label>NIM</label>
            <p>{profile?.nim || '-'}</p>
          </div>
        </div>

        <div className="profile-info-item">
          <span className="profile-info-icon">📅</span>
          <div>
            <label>Angkatan</label>
            <p>{profile?.angkatan || '-'}</p>
          </div>
        </div>

        <div className="profile-info-item">
          <span className="profile-info-icon">🏛️</span>
          <div>
            <label>Institusi</label>
            <p>{profile?.institution || '-'}</p>
          </div>
        </div>

        <div className="profile-info-item">
          <span className="profile-info-icon">📚</span>
          <div>
            <label>Program Studi</label>
            <p>{profile?.study_program || '-'}</p>
          </div>
        </div>

        <div className="profile-info-item">
          <span className="profile-info-icon">✉️</span>
          <div>
            <label>Email</label>
            <p>{session.user?.email || '-'}</p>
          </div>
        </div>
      </div>
    </div>
    </div>
)}
  
           </section>
      </div>
    </main>
  );
}

    return (
    <main className="app">
      <nav className="navbar">
        <a className="brand" href="#">
          <span className="brand-icon">U</span>
          <span>
            UKHUWAH<span className="brand-dot">.ID</span>
          </span>
        </a>
        <span className="nav-label">RUANG KEBERSAMAAN</span>
      </nav>

      <section className="hero">
        <div className="hero-content">
          <span className="eyebrow">RUANG TUMBUH BERSAMA</span>

          <h1>
            Bertumbuh Bersama,<br />
            <span>Membangun Ukhuwah.</span>
          </h1>

          <p>
            Membangun lingkungan pertemanan yang positif,
            saling menghargai, peduli, dan bebas dari bullying.
          </p>

          <div className="hero-note">
            Belajar peduli. Tumbuh bersama. Saling menghargai.
          </div>

         <div className="hero-button-group">
  <button
    className="primary-button hero-login-button"
    type="button"
    onClick={openLogin}
  >
    Masuk ke UKHUWAH.ID
  </button>

  <a
    className="hero-guide-button"
    href="#panduan-penggunaan"
  >
    Petunjuk Penggunaan
  </a>
</div>
        </div>
      </section>
        
      
<section className="public-guide" id="panduan-penggunaan">
  <div className="public-guide-heading">
    <span className="eyebrow">PANDUAN PENGGUNAAN</span>
    <h2>Mulai Perjalanan Belajarmu</h2>
    <p>
      Ikuti enam langkah berikut untuk mendaftar dan masuk
      ke platform pembelajaran UKHUWAH.ID.
    </p>
  </div>

  <div className="public-guide-grid">
    <article className="public-guide-card">
      <span>01</span>
      <h3>Klik Masuk</h3>
      <p>
        Pada halaman utama UKHUWAH.ID, klik tombol
        Masuk ke UKHUWAH.ID untuk membuka halaman login.
      </p>
    </article>

    <article className="public-guide-card">
      <span>02</span>
      <h3>Daftar Sekarang</h3>
      <p>
        Jika belum memiliki akun, klik tombol Daftar Sekarang
        untuk memulai proses pendaftaran.
      </p>
    </article>

    <article className="public-guide-card">
      <span>03</span>
      <h3>Isi Data Pendaftaran</h3>
      <p>
        Masukkan seluruh data yang diminta dengan benar
        dan lengkap, kemudian klik tombol Daftar.
      </p>
    </article>

    <article className="public-guide-card">
      <span>04</span>
      <h3>Konfirmasi Email</h3>
      <p>
        Periksa email yang digunakan saat mendaftar.
        Buka pesan konfirmasi, lalu klik Confirm Email Address.
      </p>
    </article>

    <article className="public-guide-card">
      <span>05</span>
      <h3>Kembali dan Login</h3>
      <p>
        Buka kembali UKHUWAH.ID. Klik tombol Masuk
        yang berada di bawah tombol Daftar Sekarang.
        Masukkan email dan kata sandi yang telah didaftarkan.
      </p>
    </article>

    <article className="public-guide-card">
      <span>06</span>
      <h3>Mulai Pembelajaran</h3>
      <p>
        Klik tombol Masuk. Jika login berhasil,
        kamu akan diarahkan ke halaman selanjutnya
        untuk memulai pembelajaran.
      </p>
    </article>
  </div>
</section>
        
      <section className="comic-section">
        <div className="comic-heading">
          <span className="eyebrow">CERITA DAN REFLEKSI</span>
          <h2>Sebuah Cerita, Sebuah Kesadaran.</h2>
          <p>
            Karena setiap perkataan memiliki arti,
            dan setiap orang berhak diperlakukan dengan baik.
          </p>
        </div>

        <div className="comic-grid story-grid">
          <article className="comic-panel story-panel panel-one">
            <div className="comic-number">01</div>
            <div className="story-scene">
              <span className="scene-label">SEBUAH CELAAN</span>
              <span className="story-symbol">“ ”</span>
              <p>“Ah, dia memang berbeda dari kita.”</p>
            </div>
            <div className="comic-copy">
              <h3>Candaan yang Melukai</h3>
              <p>
                Sesuatu yang dianggap lucu oleh sebagian orang
                belum tentu menyenangkan bagi orang lain.
              </p>
            </div>
          </article>

          <article className="comic-panel story-panel panel-two">
            <div className="comic-number">02</div>
            <div className="story-scene">
              <span className="scene-label">LUKA YANG TAK TERLIHAT</span>
              <span className="story-symbol">...</span>
              <p>“Aku hanya ingin dihargai.”</p>
            </div>
            <div className="comic-copy">
              <h3>Perasaan yang Terabaikan</h3>
              <p>
                Perundungan dapat membuat seseorang merasa
                tidak nyaman, tersisih, dan kehilangan rasa aman.
              </p>
            </div>
          </article>

          <article className="comic-panel story-panel panel-three">
            <div className="comic-number">03</div>
            <div className="story-scene">
              <span className="scene-label">SEBUAH KEPEDULIAN</span>
              <span className="story-symbol">♡</span>
              <p>“Kamu tidak harus menghadapi ini sendiri.”</p>
            </div>
            <div className="comic-copy">
              <h3>Hadir untuk Sesama</h3>
              <p>
                Mendengarkan tanpa menghakimi dan memberi
                dukungan dapat menjadi awal sebuah perubahan.
              </p>
            </div>
          </article>

          <article className="comic-panel story-panel panel-four">
            <div className="comic-number">04</div>
            <div className="story-scene">
              <span className="scene-label">BERSAMA LEBIH BAIK</span>
              <span className="story-symbol">✦</span>
              <p>“Mari saling menghargai dan menguatkan.”</p>
            </div>
            <div className="comic-copy">
              <h3>Membangun Ukhuwah</h3>
              <p>
                Lingkungan kampus yang positif tumbuh dari
                kepedulian dan sikap saling menghormati.
              </p>
            </div>
          </article>
        </div>

        <div className="comic-message">
          <span className="eyebrow">PESAN UNTUK KITA</span>
          <h3>
            Ukhuwah bukan tentang siapa yang paling kuat,
            tetapi bagaimana kita saling menguatkan.
          </h3>
          <p>
            Mari wujudkan lingkungan kampus yang ramah,
            peduli, dan bebas dari bullying.
          </p>
        </div>

        <div className="comic-action">
  <button
    className="primary-button"
    type="button"
    onClick={openLogin}
  >
    Mulai Perjalanan Belajar
  </button>
</div>
      </section>

      {showLogin && (
        <div
          className="login-overlay"
          onClick={(event) => {
            if (event.target === event.currentTarget) closeLogin();
          }}
        >
          <div
            className="login-card"
            role="dialog"
            aria-modal="true"
            aria-labelledby="login-title"
          >
            <button
              className="login-close"
              type="button"
              onClick={closeLogin}
              aria-label="Tutup"
            >
              ×
            </button>

            <span className="card-eyebrow">SELAMAT DATANG</span>

            <h2 id="login-title">
              {mode === 'login' ? 'Masuk ke Akun' : 'Buat Akun Baru'}
            </h2>

            <p className="card-description">
              {mode === 'login'
                ? 'Lanjutkan perjalanan belajar dan bertumbuh bersama.'
                : 'Bergabunglah dalam ruang kebersamaan UKHUWAH.ID.'}
            </p>

            {mode === 'register' && (
              <>
                <label>
                  Nama lengkap
                  <input
                    type="text"
                    placeholder="Masukkan nama lengkap"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                  />
                </label>

                <label>
                  NIM
                  <input
                    type="text"
                    placeholder="Masukkan NIM"
                    value={nim}
                    onChange={(e) => setNim(e.target.value)}
                  />
                </label>

                <label>
                  Angkatan
                  <input
                    type="text"
                    placeholder="Contoh: 2024"
                    value={angkatan}
                    onChange={(e) => setAngkatan(e.target.value)}
                  />
                </label>

                <label>
                  Institusi
                  <input
                    type="text"
                    placeholder="Nama institusi"
                    value={institution}
                    onChange={(e) => setInstitution(e.target.value)}
                  />
                </label>

                <label>
                  Program studi
                  <input
                    type="text"
                    placeholder="Nama program studi"
                    value={studyProgram}
                    onChange={(e) => setStudyProgram(e.target.value)}
                  />
                </label>
              </>
            )}

            <label>
              Email
              <input
                type="email"
                placeholder="Masukkan alamat email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                required
              />
            </label>

            <label>
              Password
              <input
                type="password"
                placeholder="Masukkan password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                required
              />
            </label>

            {authMessage && (
              <p className="auth-message">{authMessage}</p>
            )}

            <button
              className="primary-button"
              type="button"
              onClick={handleAuth}
              disabled={loading}
            >
              {loading
                ? 'Memproses...'
                : mode === 'login'
                  ? 'Masuk'
                  : 'Daftar Akun'}
            </button>

            <p className="switch-mode">
              {mode === 'login'
                ? 'Belum punya akun?'
                : 'Sudah punya akun?'}
              {' '}
              <button
                type="button"
                onClick={() => {
                  setMode(mode === 'login' ? 'register' : 'login');
                  setAuthMessage('');
                }}
              >
                {mode === 'login' ? 'Daftar sekarang' : 'Masuk'}
              </button>
            </p>
          </div>
        </div>
      )}

      <section className="creator-section">
        <div className="creator-heading">
          <span className="eyebrow">DI BALIK UKHUWAH.ID</span>
          <h2>Mengenal Pencipta</h2>
          <p>
            Sebuah gagasan untuk membangun ruang pertemanan
            yang lebih positif dan penuh kepedulian.
          </p>
        </div>

        <div className="creator-card">
          <div className="creator-photo">
            <img
              src="/profil-pencipta.jpg.jpeg"
              alt="Foto Pencipta UKHUWAH.ID"
            />
          </div>

          <div className="creator-info">
            <span className="creator-label">
              PENCIPTA & PENGEMBANG
            </span>

            <h3>Tri Rifni Rosita</h3>

            <div className="creator-line"></div>

            <p>
              UKHUWAH.ID dikembangkan sebagai ruang
              pembelajaran untuk menumbuhkan kepedulian,
              membangun lingkungan pertemanan yang positif,
              serta meningkatkan kesadaran tentang pencegahan
              bullying di lingkungan kampus.
            </p>

            <div className="creator-motto">
              "Bertumbuh Bersama, Membangun Ukhuwah."
            </div>
          </div>
        </div>

        <div className="creator-values">
          <div className="creator-value">
            <span>♡</span>
            <h4>Peduli</h4>
            <p>Peka terhadap perasaan dan keadaan sesama.</p>
          </div>

          <div className="creator-value">
            <span>✧</span>
            <h4>Menghargai</h4>
            <p>Menerima perbedaan dan menghargai pendapat orang lain.</p>
          </div>

          <div className="creator-value">
            <span>✦</span>
            <h4>Melindungi</h4>
            <p>Bersama mencegah bullying dan menjaga sesama.</p>
          </div>

          <div className="creator-value">
            <span>❖</span>
            <h4>Menghormati</h4>
            <p>Menjaga sikap dan memperlakukan setiap orang dengan baik.</p>
          </div>
        </div>

        <div className="creator-hope">
          <span className="creator-label">SEBUAH HARAPAN</span>

          <h3>
            Bersama Membangun Lingkungan yang Lebih Peduli
          </h3>

          <p>
            UKHUWAH.ID hadir sebagai ruang pembelajaran untuk
            menumbuhkan kesadaran, kepedulian, dan sikap saling
            menghargai. Melalui materi, refleksi, dan kegiatan
            pembelajaran, diharapkan setiap peserta mampu menjadi
            bagian dari perubahan positif serta ikut menciptakan
            lingkungan kampus yang bebas dari bullying.
          </p>

          <div className="creator-hope-quote">
            “Perbedaan bukan alasan untuk merendahkan,
            melainkan kesempatan untuk saling memahami.”
          </div>
        </div>
      </section>

      <footer>
        © 2026 UKHUWAH.ID · Ruang Kebersamaan
      </footer>
    </main>
  );
}

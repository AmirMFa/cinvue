<template>
  <div class="parent">
    <div class="main">
      <input type="checkbox" id="chk" aria-hidden="true" />

      <div class="loginPass">
        <form>
          <label for="chk">login by pass</label>
          <InputText class="input" type="text" name="txt" placeholder="phoneNumber" />
          <Password class="input" type="password" name="pswd" placeholder="Password" />
          <button>login</button>
        </form>
      </div>

      <div class="loginCode">
        <form>
          <label for="chk">Login by code</label>
          <InputText type="text" name="phoneNumber" placeholder="phoneNumber" />
          <InputNumber class="self-center bg-red-50" type="text" name="code" placeholder="Code" />
          <button>Login</button>
        </form>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
import InputText from "primevue/inputtext";
import InputNumber from "primevue/inputnumber";
import Password from "primevue/password";
</script>

<style scoped>
.parent {
  margin: 0;
  padding: 0;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  font-family: "Jost", sans-serif;
  background: linear-gradient(to top2, #1f2937, #1f2937, #374151);
}
.main {
  width: 350px;
  height: 500px;
  background: #1f2937;
  overflow: hidden;
  border-radius: 10px;
  box-shadow: 5px 20px 50px #000;
}
#chk {
  display: none;
}
.loginPass {
  position: relative;
  width: 100%;
  height: 100%;
}
label {
  color: #fff;
  font-size: 2rem;
  justify-content: center;
  display: flex;
  margin: 60px;
  font-weight: bold;
  cursor: pointer;
  transition: 0.5s ease-in-out;
}
.input {
  border: none;
  outline: none;
  border-radius: 5px;
}
.input::placeholder {
  color: #000;
}

button {
  width: 65%;
  height: 40px;
  margin: 10px auto;
  justify-content: center;
  display: block;
  font-size: 1em;
  font-weight: bold;
  margin-top: 20px;
  outline: none;
  border-radius: 5px;
  transition: 0.2s ease-in;
  cursor: pointer;
  background-color: transparent;
  color: #60a5fa;
  border: 1px solid;
}
button:hover {
  color: #60a6fa;
}
.loginCode {
  height: 460px;
  background: #eee;
  border-radius: 60% / 10%;
  transform: translateY(-180px);
  transition: 0.8s ease-in-out;
}
.loginCode label {
  color: #1f2937;
  transform: scale(0.6);
}

#chk:checked ~ .loginCode {
  transform: translateY(-500px);
}
#chk:checked ~ .loginCode label {
  transform: scale(1);
}
#chk:checked ~ .loginPass label {
  transform: scale(0.6);
}
</style>

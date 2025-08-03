document.addEventListener('DOMContentLoaded', function() {
            const form = document.getElementById('info-form');
            const successMessage = document.getElementById('success-message');
            const resetBtn = document.getElementById('reset-btn');
            
            form.addEventListener('submit', function(e) {
                e.preventDefault();
                
                // 重置错误信息
                document.querySelectorAll('.error-message').forEach(el => {
                    el.style.display = 'none';
                });
                
                // 获取表单值
                const name = document.getElementById('name').value.trim();
                const contact = document.getElementById('contact').value.trim();
                const email = document.getElementById('email').value.trim();
                const address = document.getElementById('address').value.trim();
                const message = document.getElementById('message').value.trim();
                
                // 验证必填字段
                let isValid = true;
                
                if (!name) {
                    document.getElementById('name-error').style.display = 'block';
                    isValid = false;
                }
                
                if (!contact) {
                    document.getElementById('contact-error').style.display = 'block';
                    isValid = false;
                }

                // 验证联系方式格式
                if (contact && !/^1[3-9]\d{9}$/.test(contact)) {
                    document.getElementById('contact-error').textContent = '请输入有效的手机号码';
                    document.getElementById('contact-error').style.display = 'block';
                    isValid = false;
                }
                
                if (!address) {
                    document.getElementById('address-error').style.display = 'block';
                    isValid = false;
                }
                
                if (!message) {
                    document.getElementById('message-error').style.display = 'block';
                    isValid = false;
                }
                
                // 验证邮箱格式（如果填写）
                if (email && !validateEmail(email)) {
                    document.getElementById('email-error').style.display = 'block';
                    isValid = false;
                }
                
                if (!isValid) return;

                // 模拟提交成功效果
                simulateSubmission();
            });
            
            resetBtn.addEventListener('click', function() {
                successMessage.classList.remove('active');
                form.reset();
            });
            
            function validateEmail(email) {
                const re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
                return re.test(String(email).toLowerCase());
            }
            
            function simulateSubmission() {
                // 显示加载效果
                const submitBtn = document.querySelector('.submit-btn');
                const originalText = submitBtn.innerHTML;
                submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> 提交中...';
                submitBtn.disabled = true;

                // 模拟网络请求延迟
                setTimeout(() => {
                    // 恢复按钮状态
                    submitBtn.innerHTML = originalText;
                    submitBtn.disabled = false;
                    
                    // 显示成功消息
                    successMessage.classList.add('active');
                    
                    // 在实际应用中，这里应该发送数据到服务器
                    // 服务器端会生成Excel文件并发送邮件
                    console.log("表单数据提交成功");
                    console.log("姓名:", name);
                    console.log("联系方式:", contact);
                    console.log("邮箱:", email || "未填写");
                    console.log("地址:", address);
                    console.log("合作意向:", message);
                }, 1500);
            }

            // 添加输入框验证
            document.getElementById('contact').addEventListener('input', function() {
                if (this.value && !/^1[3-9]\d{0,9}$/.test(this.value)) {
                    document.getElementById('contact-error').textContent = '请输入有效的手机号码';
                    document.getElementById('contact-error').style.display = 'block';
                } else {
                    document.getElementById('contact-error').style.display = 'none';
                }
            });
        });
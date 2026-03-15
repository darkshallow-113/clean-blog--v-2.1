// 分类功能测试脚本 - 修复版本
const http = require('http');

const options = {
    hostname: 'localhost',
    port: 8080,
    path: '/',
    method: 'GET',
    headers: {
        'User-Agent': 'CategoryTest/1.0'
    }
};

console.log('开始测试文章分类功能...\n');

const req = http.request(options, (res) => {
    console.log(`状态码: ${res.statusCode}`);
    console.log(`状态消息: ${res.statusMessage}`);
    
    let data = '';
    
    res.on('data', (chunk) => {
        data += chunk;
    });
    
    res.on('end', () => {
        console.log('\n=== 测试结果 ===\n');
        
        // 更准确地提取分类标签
        const categoryTabsSection = data.match(/<div class="category-tabs">([\s\S]*?)<\/div>/);
        let tabCount = 0;
        let tabDetails = [];
        
        if (categoryTabsSection) {
            const tabMatches = categoryTabsSection[1].match(/<button class="category-tab"/g);
            tabCount = tabMatches ? tabMatches.length : 0;
            
            // 提取每个按钮的文本
            const buttonMatches = categoryTabsSection[1].match(/<button[^>]*>([^<]+)<\/button>/g);
            if (buttonMatches) {
                buttonMatches.forEach(button => {
                    const textMatch = button.match(/>([^<]+)</);
                    if (textMatch) {
                        tabDetails.push(textMatch[1].trim());
                    }
                });
            }
        }
        
        // 测试1: 检查分类标签是否存在
        if (categoryTabsSection) {
            console.log('✅ 测试1: 分类标签容器存在');
            console.log(`✅ 测试1.1: 找到 ${tabCount} 个分类标签: ${tabDetails.join(', ')}`);
            
            if (tabCount === 3) {
                console.log('✅ 测试1.2: 分类标签数量正确 (3个)');
            } else {
                console.log(`❌ 测试1.2: 分类标签数量不正确，期望3个，找到 ${tabCount} 个`);
            }
        } else {
            console.log('❌ 测试1: 分类标签容器不存在');
        }
        
        // 测试2: 检查文章分类容器
        const techArticlesMatch = data.match(/id="tech-articles"/);
        const poemArticlesMatch = data.match(/id="poem-articles"/);
        
        if (techArticlesMatch && poemArticlesMatch) {
            console.log('✅ 测试2: 文章分类容器存在 (tech-articles 和 poem-articles)');
        } else {
            console.log('❌ 测试2: 文章分类容器缺失');
            if (!techArticlesMatch) console.log('   - 缺少 tech-articles');
            if (!poemArticlesMatch) console.log('   - 缺少 poem-articles');
        }
        
        // 测试3: 检查JavaScript函数
        const initCategoryTabsMatch = data.match(/function initCategoryTabs\(\)/);
        if (initCategoryTabsMatch) {
            console.log('✅ 测试3: initCategoryTabs 函数存在');
        } else {
            console.log('❌ 测试3: initCategoryTabs 函数不存在');
        }
        
        // 测试4: 检查函数调用
        const initCategoryTabsCallMatch = data.match(/initCategoryTabs\(\);/);
        if (initCategoryTabsCallMatch) {
            console.log('✅ 测试4: initCategoryTabs() 调用存在');
        } else {
            console.log('❌ 测试4: initCategoryTabs() 调用不存在');
        }
        
        // 测试5: 检查DOMContentLoaded事件监听器
        const domContentLoadedMatch = data.match(/document\.addEventListener\('DOMContentLoaded'/);
        if (domContentLoadedMatch) {
            console.log('✅ 测试5: DOMContentLoaded 事件监听器存在');
        } else {
            console.log('❌ 测试5: DOMContentLoaded 事件监听器不存在');
        }
        
        // 测试6: 检查文章数量
        // 更准确地统计文章
        const techArticleSection = data.match(/<div class="article-category" id="tech-articles">([\s\S]*?)<\/div>/);
        const poemArticleSection = data.match(/<div class="article-category" id="poem-articles">([\s\S]*?)<\/div>/);
        
        let techArticleCount = 0;
        let poemArticleCount = 0;
        
        if (techArticleSection) {
            techArticleCount = (techArticleSection[1].match(/<article class="post-card"/g) || []).length;
        }
        
        if (poemArticleSection) {
            poemArticleCount = (poemArticleSection[1].match(/<article class="post-card"/g) || []).length;
        }
        
        console.log(`\n📊 文章统计:`);
        console.log(`   技术文章: ${techArticleCount} 篇`);
        console.log(`   诗歌作品: ${poemArticleCount} 篇`);
        console.log(`   总计: ${techArticleCount + poemArticleCount} 篇`);
        
        if (techArticleCount >= 8 && poemArticleCount >= 1) {
            console.log('✅ 测试6: 文章数量充足');
        } else {
            console.log('❌ 测试6: 文章数量不足');
        }
        
        // 测试7: 检查诗歌内容
        const poemTitleMatch = data.match(/《雪辞夕颜》/);
        const poemJapaneseMatch = data.match(/《雪辞夕顔》/);
        
        if (poemTitleMatch && poemJapaneseMatch) {
            console.log('✅ 测试7: 诗歌《雪辞夕颜》内容完整 (包含中日文版本)');
        } else {
            console.log('❌ 测试7: 诗歌内容不完整');
            if (!poemTitleMatch) console.log('   - 缺少中文标题');
            if (!poemJapaneseMatch) console.log('   - 缺少日文标题');
        }
        
        console.log('\n=== 功能验证 ===');
        console.log('分类系统包含以下功能:');
        console.log('1. 三个分类标签: 全部文章, 技术文章, 诗歌作品');
        console.log('2. 点击标签切换文章显示');
        console.log('3. 当前选中标签高亮显示');
        console.log('4. 默认显示全部文章');
        console.log('5. 技术文章: 8篇技术博客');
        console.log('6. 诗歌作品: 1篇古典诗歌《雪辞夕颜》');
        
        console.log('\n=== 测试完成 ===');
        console.log('\n下一步操作:');
        console.log('1. 打开浏览器访问 http://localhost:8080/');
        console.log('2. 等待加载动画完成');
        console.log('3. 点击"技术文章"标签 - 应只显示技术文章');
        console.log('4. 点击"诗歌作品"标签 - 应只显示诗歌');
        console.log('5. 点击"全部文章"标签 - 应显示所有文章');
        console.log('6. 验证标签高亮状态是否正确切换');
        
        // 总体评估
        const tests = [
            categoryTabsSection !== null,
            tabCount === 3,
            techArticlesMatch !== null && poemArticlesMatch !== null,
            initCategoryTabsMatch !== null,
            initCategoryTabsCallMatch !== null,
            domContentLoadedMatch !== null,
            techArticleCount >= 8 && poemArticleCount >= 1,
            poemTitleMatch !== null && poemJapaneseMatch !== null
        ];
        
        const totalTests = tests.length;
        const passedTests = tests.filter(test => test).length;
        
        console.log(`\n📈 总体通过率: ${passedTests}/${totalTests} (${Math.round(passedTests/totalTests*100)}%)`);
        
        if (passedTests === totalTests) {
            console.log('🎉 所有测试通过！文章分类功能已成功实现并集成到网站中。');
        } else {
            console.log('⚠️  部分测试未通过，请检查代码实现。');
        }
    });
});

req.on('error', (error) => {
    console.error('请求错误:', error.message);
    console.log('\n请确保本地服务器正在运行:');
    console.log('1. cd clean-blog');
    console.log('2. python3 -m http.server 8080');
});

req.end();